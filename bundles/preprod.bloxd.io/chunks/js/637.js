export const id = 637;
export const ids = [637];
export const modules = {
  55263: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => CV
    });
    var tV = PV(70),
      pV = PV(6158),
      fV = PV(1982),
      IV = PV(1250),
      SV = PV.n(IV),
      gV = PV(1736),
      jV = PV(1338),
      ZV = PV(6137),
      cV = PV(6148),
      bV = PV(6151),
      kV = PV(1452);

    function LV(VV) {
      return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    ZV.c.registerLanguage("javascript", cV.e), ZV.c.registerLanguage("typescript", bV.c);

    function TV(VV, XV) {
      const PV = LV(VV).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${XV}" title="${PV}" aria-label="${PV}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function wV(VV, XV) {
      const PV = [],
        tV = VV.toLowerCase(),
        pV = XV.toLowerCase();
      let fV = 0;
      for (; fV < VV.length;) {
        const IV = tV.indexOf(pV, fV);
        if (-1 === IV) {
          PV.push(VV.slice(fV));
          break
        }
        IV > fV && PV.push(VV.slice(fV, IV)), PV.push((0, kV.jsx)("mark", {
          className: "DocsHighlight",
          children: VV.slice(IV, IV + XV.length)
        }, IV)), fV = IV + XV.length
      }
      return PV
    }
    var nV = PV(1596),
      eV = PV(1646),
      sV = PV(39783),
      YV = PV(39791);
    const UV = {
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
      CV = (0, tV.memo)((function(VV) {
        var XV, PV, IV, cV, bV, CV, lV;
        let {
          popOutDocs: EV,
          hideDocs: OV,
          tutorialEnabled: FV
        } = VV;
        const [KV, rV] = (0, tV.useState)(pV.e[0].id), WV = (0, tV.useRef)(null), dV = (0, tV.useRef)(null), [aV, iV] = (0, tV.useState)(""), [zV, uV] = (0, tV.useState)(0), [vV, DV] = (0, tV.useState)(null), [BV, QV] = (0, tV.useState)(!1), [oV, hV] = (0, tV.useState)(160), qV = (0, tV.useRef)(!1), GV = (0, tV.useRef)(null), JV = (0, sV.l)("docsOverview"), [NV, RV] = (0, tV.useState)(0), MV = Object.values(UV).some((VV => (null === VV || void 0 === VV ? void 0 : VV.tabStep) === JV));
        (0, tV.useEffect)((() => {
          MV && aV.length > 0 && (iV(""), RV((VV => VV + 1)))
        }), [MV, aV]);
        const AV = aV.length > 0,
          yV = (0, tV.useMemo)((() => function(VV) {
            if (!VV) return [];
            const XV = VV.toLowerCase(),
              PV = [];
            for (const tV of pV.e) {
              const VV = tV.content.toLowerCase();
              let pV = 0,
                fV = -1,
                IV = 0,
                SV = VV.indexOf(XV, IV);
              for (; - 1 !== SV;) - 1 === fV && (fV = SV), pV++, IV = SV + XV.length, SV = VV.indexOf(XV, IV);
              if (0 === pV) continue;
              const gV = Math.max(0, fV - 40),
                jV = Math.min(tV.content.length, fV + XV.length + 40),
                ZV = (gV > 0 ? "..." : "") + tV.content.slice(gV, jV).replace(/\n/g, " ") + (jV < tV.content.length ? "..." : "");
              PV.push({
                doc: tV,
                matchCount: pV,
                snippet: ZV
              })
            }
            return PV.sort(((VV, XV) => XV.matchCount - VV.matchCount)), PV
          }(aV)), [aV]),
          xV = AV ? null !== (XV = null !== (PV = null === (IV = yV.find((VV => VV.doc.id === KV))) || void 0 === IV ? void 0 : IV.doc) && void 0 !== PV ? PV : null === (cV = yV[0]) || void 0 === cV ? void 0 : cV.doc) && void 0 !== XV ? XV : null : null !== (bV = pV.e.find((VV => VV.id === KV))) && void 0 !== bV ? bV : pV.e[0],
          {
            t: HV
          } = (0, jV.F)(),
          mV = HV("codeEditor:copySnippet"),
          VX = (0, tV.useMemo)((() => xV ? function(VV, XV, PV, tV) {
            let pV = XV;
            pV = pV.replace(/\r\n/g, "\n");
            const fV = [];
            pV = pV.replace(/```(\w*)\n([\s\S]*?)```/g, ((VV, XV, tV) => {
              const pV = fV.length;
              let IV = LV(tV);
              try {
                IV = ZV.c.highlight(tV.trimEnd(), {
                  language: XV
                }).value
              } catch (SV) {
                console.warn("Could not highlight documentation code block", SV)
              }
              return fV.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${XV}"><code>${IV}</code></pre>${TV(PV,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${pV}\0`
            })), pV = pV.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((XV, tV, pV) => {
              const IV = fV.length,
                SV = 2 === tV.length ? pV.replace(/^ (.*) $/, "$1") : pV;
              let gV = LV(SV);
              try {
                "apiReference" !== VV && "callbacks" !== VV || (gV = ZV.c.highlight(SV.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (jV) {
                console.warn("Could not highlight documentation snippet", jV)
              }
              return fV.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${gV}</code>${TV(PV,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${IV}\0`
            })), pV = LV(pV), pV = pV.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), pV = pV.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), pV = pV.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), pV = pV.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), pV = pV.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), pV = pV.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((VV, XV, PV) => PV.startsWith("#") ? `<a class="DocsAnchor" data-id="${PV}">${XV}</a>` : `<a href="${PV}" target="_blank" rel="noopener noreferrer">${XV}</a>`)), pV = pV.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((VV, XV, PV, tV) => `<table class="DocsTable"><thead><tr>${XV.split("|").slice(1,-1).map((VV=>`<th>${VV.trim()}</th>`)).join("")}</tr></thead><tbody>${tV.trim().split("\n").map((VV=>`<tr>${VV.split("|").slice(1,-1).map((VV=>`<td>${VV.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), pV = pV.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((VV, XV) => function(VV, XV) {
              const PV = "*" === XV,
                tV = [];
              for (const SV of VV.split("\n")) {
                const VV = SV.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                VV && tV.push({
                  indent: VV[1].replace(/\t/g, "  ").length,
                  content: VV[2]
                })
              }
              let pV = "";
              const fV = [],
                IV = PV ? "ol" : "ul";
              for (const {
                  indent: SV,
                  content: gV
                }
                of tV) {
                for (; fV.length > 0 && SV < fV[fV.length - 1];) pV += `</${IV}></li>`, fV.pop();
                (0 === fV.length || SV > fV[fV.length - 1]) && (fV.length > 0 && (pV = pV.replace(/<\/li>$/, "")), pV += `<${IV} class="DocsList">`, fV.push(SV)), pV += `<li class="DocsListItem">${gV}</li>`
              }
              for (; fV.length > 0;) pV += `</${IV}>`, fV.pop(), fV.length > 0 && (pV += "</li>");
              return pV
            }(VV, XV))), pV = pV.replace(/\n{2,}/g, "\n<br/>\n");
            for (let IV = 0; IV < fV.length; IV++) pV = pV.replace(`\0PLACEHOLDER_${IV}\0`, fV[IV]);
            if (tV) {
              const VV = LV(tV).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                XV = new RegExp(VV, "gi");
              pV = pV.replace(/([^<>]+)(?=<|$)/g, (VV => VV.replace(XV, (VV => `<mark class="DocsHighlight">${VV}</mark>`))))
            }
            return pV
          }(xV.id, xV.content, mV, AV ? aV : void 0) : ""), [xV, mV, AV, aV]);
        (0, tV.useEffect)((() => {
          const VV = dV.current;
          if (!VV) return;
          const XV = VV => {
            var XV, PV, tV, pV, fV;
            const IV = null === (XV = (PV = VV.target).closest) || void 0 === XV ? void 0 : XV.call(PV, ".DocsCopyButton");
            if (!IV) return;
            VV.preventDefault(), VV.stopPropagation();
            const SV = null !== (tV = null === (pV = IV.parentElement) || void 0 === pV || null === (fV = pV.querySelector("code")) || void 0 === fV ? void 0 : fV.textContent) && void 0 !== tV ? tV : "";
            navigator.clipboard.writeText(SV.trimEnd()).then((() => {
              IV.classList.add("Copied"), setTimeout((() => {
                IV.classList.remove("Copied")
              }), 1500)
            })).catch((VV => {
              console.warn("Could not copy documentation code", VV)
            }))
          };
          return VV.addEventListener("click", XV, !0), () => {
            VV.removeEventListener("click", XV, !0)
          }
        }), []);
        const [XX, PX] = (0, tV.useState)(0);
        (0, tV.useEffect)((() => {
          if (!AV || !dV.current) return void PX(0);
          const VV = dV.current.querySelectorAll(".DocsHighlight").length;
          PX(VV)
        }), [AV, VX]), (0, tV.useEffect)((() => {
          if (null === vV || !dV.current) return;
          DV(null);
          const VV = dV.current.querySelectorAll(".DocsHighlight");
          if (0 === VV.length) return;
          const XV = Math.min(vV, VV.length - 1);
          uV(XV), VV.forEach((VV => {
            VV.classList.remove("DocsHighlightActive")
          })), VV[XV].classList.add("DocsHighlightActive"), VV[XV].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [vV, VX]);
        const tX = (0, tV.useCallback)((VV => {
            if (!dV.current) return;
            const XV = dV.current.querySelectorAll(".DocsHighlight");
            if (0 === XV.length) return;
            const PV = (zV + VV + XV.length) % XV.length;
            uV(PV), DV(PV)
          }), [zV]),
          pX = (0, tV.useCallback)((VV => {
            var XV;
            const PV = null === (XV = UV[VV]) || void 0 === XV ? void 0 : XV.tabStep;
            PV && PV === JV && (0, YV.f)(PV), VV !== KV ? (QV(!0), rV(VV), uV(0), dV.current && (dV.current.scrollTop = 0), AV && DV(0)) : QV(!BV)
          }), [AV, KV, BV, JV]),
          fX = (0, tV.useCallback)((VV => {
            var XV;
            const PV = Array.from((null === (XV = dV.current) || void 0 === XV ? void 0 : XV.querySelectorAll(".DocsH2, .DocsH3")) || []).find((XV => {
              var PV;
              return null === (PV = XV.textContent) || void 0 === PV ? void 0 : PV.includes(VV)
            }));
            PV && PV.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [dV]),
          IX = (0, tV.useCallback)((VV => {
            var XV, PV;
            const tV = null !== (XV = null === (PV = WV.current) || void 0 === PV ? void 0 : PV.clientWidth) && void 0 !== XV ? XV : window.innerWidth,
              pV = Math.max(120, tV - 200);
            return Math.min(Math.max(VV, 120), pV)
          }), []),
          SX = (0, tV.useCallback)((() => {
            var VV;
            qV.current && (qV.current = !1, null === (VV = WV.current) || void 0 === VV || VV.classList.remove("DocsSidebarResizing"))
          }), []),
          gX = (0, tV.useCallback)((VV => {
            var XV;
            VV.preventDefault(), qV.current = !0, null === (XV = WV.current) || void 0 === XV || XV.classList.add("DocsSidebarResizing")
          }), []);
        (0, tV.useEffect)((() => {
          const VV = WV.current,
            XV = VV => {
              if (!qV.current || !WV.current) return;
              const XV = WV.current.getBoundingClientRect().left;
              hV(IX(VV.clientX - XV))
            };
          return window.addEventListener("mousemove", XV), window.addEventListener("mouseup", SX), () => {
            window.removeEventListener("mousemove", XV), window.removeEventListener("mouseup", SX), null === VV || void 0 === VV || VV.classList.remove("DocsSidebarResizing")
          }
        }), [IX, SX]);
        const jX = (0, tV.useCallback)((VV => {
          if (VV) {
            const [XV, PV] = VV.slice(1).split("-");
            PV && (GV.current = {
              docId: XV,
              subsection: PV
            }), XV && pX(XV)
          }
        }), [pX]);
        (0, tV.useEffect)((() => {
          const VV = GV.current;
          VV && KV === VV.docId && (setTimeout((() => {
            fX(VV.subsection)
          }), 0), GV.current = null)
        })), (0, tV.useEffect)((() => {
          if (!dV.current) return;
          dV.current.querySelectorAll("a.DocsAnchor").forEach((VV => {
            VV.addEventListener("click", (XV => {
              XV.preventDefault(), jX(VV.dataset.id)
            }))
          }))
        }), [KV, jX]);
        const ZX = Object.values(UV).find((VV => (null === VV || void 0 === VV ? void 0 : VV.pageStep) === JV));
        return (0, kV.jsx)(sV.h, {
          tutorial: "docsOverview",
          step: null !== (CV = null === ZX || void 0 === ZX ? void 0 : ZX.pageStep) && void 0 !== CV ? CV : "docsPanel",
          text: HV(null !== (lV = null === ZX || void 0 === ZX ? void 0 : ZX.pageText) && void 0 !== lV ? lV : "codeEditor:tutorialDocsPanel"),
          enabled: FV,
          placement: "left",
          onPrevious: ZX ? void 0 : OV,
          children: (0, kV.jsxs)("div", {
            className: "DocsPanel",
            ref: WV,
            children: [(0, kV.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, kV.jsx)("span", {
                className: "DocsPanelTitle",
                children: HV("general:docs")
              })
            }), (0, kV.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, kV.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: oV,
                  minWidth: oV,
                  maxWidth: oV
                },
                children: [(0, kV.jsx)(fV.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: VV => {
                    iV(VV), uV(0), DV(0)
                  }
                }, NV), (0, kV.jsx)("div", {
                  className: "DocsNavList",
                  children: AV ? yV.map((VV => (0, kV.jsxs)("div", {
                    className: SV()("DocsNavItem", "SearchResult", {
                      Active: VV.doc.id === (null === xV || void 0 === xV ? void 0 : xV.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      pX(VV.doc.id)
                    },
                    children: [(0, kV.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [VV.doc.title, (0, kV.jsx)("span", {
                        className: "SearchResultCount",
                        children: VV.matchCount
                      })]
                    }), (0, kV.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: wV(VV.snippet, aV)
                    })]
                  }, VV.doc.id))) : pV.e.map((VV => {
                    const XV = (0, kV.jsxs)("div", {
                        className: SV()("DocsNavItem", {
                          Active: VV.id === (null === xV || void 0 === xV ? void 0 : xV.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          pX(VV.id)
                        },
                        children: [(0, kV.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: VV.title
                        }), VV.subsections && VV.id === (null === xV || void 0 === xV ? void 0 : xV.id) && BV && (0, kV.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, kV.jsx)(nV.e, {
                            name: "angle-down"
                          })
                        }), VV.subsections && (VV.id !== (null === xV || void 0 === xV ? void 0 : xV.id) || !BV) && (0, kV.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, kV.jsx)(nV.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      PV = UV[VV.id];
                    return (0, kV.jsxs)(tV.Fragment, {
                      children: [PV && (0, kV.jsx)(sV.h, {
                        tutorial: "docsOverview",
                        step: PV.tabStep,
                        text: HV(PV.tabText),
                        enabled: FV,
                        placement: "left",
                        waitForClick: !0,
                        children: XV
                      }), !PV && XV, BV && VV.subsections && VV.id === (null === xV || void 0 === xV ? void 0 : xV.id) && VV.subsections.map((VV => (0, kV.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          fX(VV)
                        },
                        children: VV
                      }, VV)))]
                    }, VV.id)
                  }))
                }), (0, kV.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, kV.jsx)(eV.h, {
                    tooltipInner: HV("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, kV.jsx)(gV.d, {
                      className: "DocsSidebarButton",
                      onClick: EV,
                      children: HV("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, kV.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: gX
              }), (0, kV.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [AV && XX > 0 && (0, kV.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, kV.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [zV + 1, " / ", XX]
                  }), (0, kV.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tX(-1)
                    },
                    children: "\u25b2"
                  }), (0, kV.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tX(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, kV.jsx)("div", {
                  className: "DocsContent",
                  ref: dV,
                  dangerouslySetInnerHTML: {
                    __html: VX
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
for (const VV in modules) Object.freeze(modules[VV]);