export const id = 667;
export const ids = [667];
export const modules = {
  57574: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => JN
    });
    var tN = eN(77),
      ON = eN(7158),
      VN = eN(2092),
      uN = eN(1354),
      KN = eN.n(uN),
      HN = eN(1797),
      FN = eN(1441),
      fN = eN(7127),
      rN = eN(7140),
      dN = eN(7149),
      LN = eN(1521);

    function BN(NN) {
      return NN.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    fN.c.registerLanguage("javascript", rN.e), fN.c.registerLanguage("typescript", dN.d);

    function jN(NN, nN) {
      const eN = BN(NN).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${nN}" title="${eN}" aria-label="${eN}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function TN(NN, nN) {
      const eN = [],
        tN = NN.toLowerCase(),
        ON = nN.toLowerCase();
      let VN = 0;
      for (; VN < NN.length;) {
        const uN = tN.indexOf(ON, VN);
        if (-1 === uN) {
          eN.push(NN.slice(VN));
          break
        }
        uN > VN && eN.push(NN.slice(VN, uN)), eN.push((0, LN.jsx)("mark", {
          className: "DocsHighlight",
          children: NN.slice(uN, uN + nN.length)
        }, uN)), VN = uN + nN.length
      }
      return eN
    }
    var hN = eN(1709),
      RN = eN(1676),
      XN = eN(41056),
      YN = eN(41065);
    const gN = {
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
      JN = (0, tN.memo)((function(NN) {
        var nN, eN, uN, rN, dN, JN, iN;
        let {
          popOutDocs: wN,
          hideDocs: ZN,
          tutorialEnabled: bN
        } = NN;
        const [GN, sN] = (0, tN.useState)(ON.b[0].id), cN = (0, tN.useRef)(null), oN = (0, tN.useRef)(null), [yN, CN] = (0, tN.useState)(""), [MN, DN] = (0, tN.useState)(0), [pN, vN] = (0, tN.useState)(null), [IN, SN] = (0, tN.useState)(!1), [kN, UN] = (0, tN.useState)(160), QN = (0, tN.useRef)(!1), lN = (0, tN.useRef)(null), xN = (0, XN.k)("docsOverview"), [aN, PN] = (0, tN.useState)(0), EN = Object.values(gN).some((NN => (null === NN || void 0 === NN ? void 0 : NN.tabStep) === xN));
        (0, tN.useEffect)((() => {
          EN && yN.length > 0 && (CN(""), PN((NN => NN + 1)))
        }), [EN, yN]);
        const mN = yN.length > 0,
          WN = (0, tN.useMemo)((() => function(NN) {
            if (!NN) return [];
            const nN = NN.toLowerCase(),
              eN = [];
            for (const tN of ON.b) {
              const NN = tN.content.toLowerCase();
              let ON = 0,
                VN = -1,
                uN = 0,
                KN = NN.indexOf(nN, uN);
              for (; - 1 !== KN;) - 1 === VN && (VN = KN), ON++, uN = KN + nN.length, KN = NN.indexOf(nN, uN);
              if (0 === ON) continue;
              const HN = Math.max(0, VN - 40),
                FN = Math.min(tN.content.length, VN + nN.length + 40),
                fN = (HN > 0 ? "..." : "") + tN.content.slice(HN, FN).replace(/\n/g, " ") + (FN < tN.content.length ? "..." : "");
              eN.push({
                doc: tN,
                matchCount: ON,
                snippet: fN
              })
            }
            return eN.sort(((NN, nN) => nN.matchCount - NN.matchCount)), eN
          }(yN)), [yN]),
          zN = mN ? null !== (nN = null !== (eN = null === (uN = WN.find((NN => NN.doc.id === GN))) || void 0 === uN ? void 0 : uN.doc) && void 0 !== eN ? eN : null === (rN = WN[0]) || void 0 === rN ? void 0 : rN.doc) && void 0 !== nN ? nN : null : null !== (dN = ON.b.find((NN => NN.id === GN))) && void 0 !== dN ? dN : ON.b[0],
          {
            t: qN
          } = (0, FN.D)(),
          AN = qN("codeEditor:copySnippet"),
          Nn = (0, tN.useMemo)((() => zN ? function(NN, nN, eN, tN) {
            let ON = nN;
            ON = ON.replace(/\r\n/g, "\n");
            const VN = [];
            ON = ON.replace(/```(\w*)\n([\s\S]*?)```/g, ((NN, nN, tN) => {
              const ON = VN.length;
              let uN = BN(tN);
              try {
                uN = fN.c.highlight(tN.trimEnd(), {
                  language: nN
                }).value
              } catch (KN) {
                console.warn("Could not highlight documentation code block", KN)
              }
              return VN.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${nN}"><code>${uN}</code></pre>${jN(eN,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${ON}\0`
            })), ON = ON.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((nN, tN, ON) => {
              const uN = VN.length,
                KN = 2 === tN.length ? ON.replace(/^ (.*) $/, "$1") : ON;
              let HN = BN(KN);
              try {
                "apiReference" !== NN && "callbacks" !== NN || (HN = fN.c.highlight(KN.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (FN) {
                console.warn("Could not highlight documentation snippet", FN)
              }
              return VN.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${HN}</code>${jN(eN,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${uN}\0`
            })), ON = BN(ON), ON = ON.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), ON = ON.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), ON = ON.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), ON = ON.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), ON = ON.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), ON = ON.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((NN, nN, eN) => eN.startsWith("#") ? `<a class="DocsAnchor" data-id="${eN}">${nN}</a>` : `<a href="${eN}" target="_blank" rel="noopener noreferrer">${nN}</a>`)), ON = ON.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((NN, nN, eN, tN) => `<table class="DocsTable"><thead><tr>${nN.split("|").slice(1,-1).map((NN=>`<th>${NN.trim()}</th>`)).join("")}</tr></thead><tbody>${tN.trim().split("\n").map((NN=>`<tr>${NN.split("|").slice(1,-1).map((NN=>`<td>${NN.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), ON = ON.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((NN, nN) => function(NN, nN) {
              const eN = "*" === nN,
                tN = [];
              for (const KN of NN.split("\n")) {
                const NN = KN.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                NN && tN.push({
                  indent: NN[1].replace(/\t/g, "  ").length,
                  content: NN[2]
                })
              }
              let ON = "";
              const VN = [],
                uN = eN ? "ol" : "ul";
              for (const {
                  indent: KN,
                  content: HN
                }
                of tN) {
                for (; VN.length > 0 && KN < VN[VN.length - 1];) ON += `</${uN}></li>`, VN.pop();
                (0 === VN.length || KN > VN[VN.length - 1]) && (VN.length > 0 && (ON = ON.replace(/<\/li>$/, "")), ON += `<${uN} class="DocsList">`, VN.push(KN)), ON += `<li class="DocsListItem">${HN}</li>`
              }
              for (; VN.length > 0;) ON += `</${uN}>`, VN.pop(), VN.length > 0 && (ON += "</li>");
              return ON
            }(NN, nN))), ON = ON.replace(/\n{2,}/g, "\n<br/>\n");
            for (let uN = 0; uN < VN.length; uN++) ON = ON.replace(`\0PLACEHOLDER_${uN}\0`, VN[uN]);
            if (tN) {
              const NN = BN(tN).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                nN = new RegExp(NN, "gi");
              ON = ON.replace(/([^<>]+)(?=<|$)/g, (NN => NN.replace(nN, (NN => `<mark class="DocsHighlight">${NN}</mark>`))))
            }
            return ON
          }(zN.id, zN.content, AN, mN ? yN : void 0) : ""), [zN, AN, mN, yN]);
        (0, tN.useEffect)((() => {
          const NN = oN.current;
          if (!NN) return;
          const nN = NN => {
            var nN, eN, tN, ON, VN;
            const uN = null === (nN = (eN = NN.target).closest) || void 0 === nN ? void 0 : nN.call(eN, ".DocsCopyButton");
            if (!uN) return;
            NN.preventDefault(), NN.stopPropagation();
            const KN = null !== (tN = null === (ON = uN.parentElement) || void 0 === ON || null === (VN = ON.querySelector("code")) || void 0 === VN ? void 0 : VN.textContent) && void 0 !== tN ? tN : "";
            navigator.clipboard.writeText(KN.trimEnd()).then((() => {
              uN.classList.add("Copied"), setTimeout((() => {
                uN.classList.remove("Copied")
              }), 1500)
            })).catch((NN => {
              console.warn("Could not copy documentation code", NN)
            }))
          };
          return NN.addEventListener("click", nN, !0), () => {
            NN.removeEventListener("click", nN, !0)
          }
        }), []);
        const [nn, en] = (0, tN.useState)(0);
        (0, tN.useEffect)((() => {
          if (!mN || !oN.current) return void en(0);
          const NN = oN.current.querySelectorAll(".DocsHighlight").length;
          en(NN)
        }), [mN, Nn]), (0, tN.useEffect)((() => {
          if (null === pN || !oN.current) return;
          vN(null);
          const NN = oN.current.querySelectorAll(".DocsHighlight");
          if (0 === NN.length) return;
          const nN = Math.min(pN, NN.length - 1);
          DN(nN), NN.forEach((NN => {
            NN.classList.remove("DocsHighlightActive")
          })), NN[nN].classList.add("DocsHighlightActive"), NN[nN].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [pN, Nn]);
        const tn = (0, tN.useCallback)((NN => {
            if (!oN.current) return;
            const nN = oN.current.querySelectorAll(".DocsHighlight");
            if (0 === nN.length) return;
            const eN = (MN + NN + nN.length) % nN.length;
            DN(eN), vN(eN)
          }), [MN]),
          On = (0, tN.useCallback)((NN => {
            var nN;
            const eN = null === (nN = gN[NN]) || void 0 === nN ? void 0 : nN.tabStep;
            eN && eN === xN && (0, YN.g)(eN), NN !== GN ? (SN(!0), sN(NN), DN(0), oN.current && (oN.current.scrollTop = 0), mN && vN(0)) : SN(!IN)
          }), [mN, GN, IN, xN]),
          Vn = (0, tN.useCallback)((NN => {
            var nN;
            const eN = Array.from((null === (nN = oN.current) || void 0 === nN ? void 0 : nN.querySelectorAll(".DocsH2, .DocsH3")) || []).find((nN => {
              var eN;
              return null === (eN = nN.textContent) || void 0 === eN ? void 0 : eN.includes(NN)
            }));
            eN && eN.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [oN]),
          un = (0, tN.useCallback)((NN => {
            var nN, eN;
            const tN = null !== (nN = null === (eN = cN.current) || void 0 === eN ? void 0 : eN.clientWidth) && void 0 !== nN ? nN : window.innerWidth,
              ON = Math.max(120, tN - 200);
            return Math.min(Math.max(NN, 120), ON)
          }), []),
          Kn = (0, tN.useCallback)((() => {
            var NN;
            QN.current && (QN.current = !1, null === (NN = cN.current) || void 0 === NN || NN.classList.remove("DocsSidebarResizing"))
          }), []),
          Hn = (0, tN.useCallback)((NN => {
            var nN;
            NN.preventDefault(), QN.current = !0, null === (nN = cN.current) || void 0 === nN || nN.classList.add("DocsSidebarResizing")
          }), []);
        (0, tN.useEffect)((() => {
          const NN = cN.current,
            nN = NN => {
              if (!QN.current || !cN.current) return;
              const nN = cN.current.getBoundingClientRect().left;
              UN(un(NN.clientX - nN))
            };
          return window.addEventListener("mousemove", nN), window.addEventListener("mouseup", Kn), () => {
            window.removeEventListener("mousemove", nN), window.removeEventListener("mouseup", Kn), null === NN || void 0 === NN || NN.classList.remove("DocsSidebarResizing")
          }
        }), [un, Kn]);
        const Fn = (0, tN.useCallback)((NN => {
          if (NN) {
            const [nN, eN] = NN.slice(1).split("-");
            eN && (lN.current = {
              docId: nN,
              subsection: eN
            }), nN && On(nN)
          }
        }), [On]);
        (0, tN.useEffect)((() => {
          const NN = lN.current;
          NN && GN === NN.docId && (setTimeout((() => {
            Vn(NN.subsection)
          }), 0), lN.current = null)
        })), (0, tN.useEffect)((() => {
          if (!oN.current) return;
          oN.current.querySelectorAll("a.DocsAnchor").forEach((NN => {
            NN.addEventListener("click", (nN => {
              nN.preventDefault(), Fn(NN.dataset.id)
            }))
          }))
        }), [GN, Fn]);
        const fn = Object.values(gN).find((NN => (null === NN || void 0 === NN ? void 0 : NN.pageStep) === xN));
        return (0, LN.jsx)(XN.i, {
          tutorial: "docsOverview",
          step: null !== (JN = null === fn || void 0 === fn ? void 0 : fn.pageStep) && void 0 !== JN ? JN : "docsPanel",
          text: qN(null !== (iN = null === fn || void 0 === fn ? void 0 : fn.pageText) && void 0 !== iN ? iN : "codeEditor:tutorialDocsPanel"),
          enabled: bN,
          placement: "left",
          onPrevious: fn ? void 0 : ZN,
          children: (0, LN.jsxs)("div", {
            className: "DocsPanel",
            ref: cN,
            children: [(0, LN.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, LN.jsx)("span", {
                className: "DocsPanelTitle",
                children: qN("general:docs")
              })
            }), (0, LN.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, LN.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: kN,
                  minWidth: kN,
                  maxWidth: kN
                },
                children: [(0, LN.jsx)(VN.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: NN => {
                    CN(NN), DN(0), vN(0)
                  }
                }, aN), (0, LN.jsx)("div", {
                  className: "DocsNavList",
                  children: mN ? WN.map((NN => (0, LN.jsxs)("div", {
                    className: KN()("DocsNavItem", "SearchResult", {
                      Active: NN.doc.id === (null === zN || void 0 === zN ? void 0 : zN.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      On(NN.doc.id)
                    },
                    children: [(0, LN.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [NN.doc.title, (0, LN.jsx)("span", {
                        className: "SearchResultCount",
                        children: NN.matchCount
                      })]
                    }), (0, LN.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: TN(NN.snippet, yN)
                    })]
                  }, NN.doc.id))) : ON.b.map((NN => {
                    const nN = (0, LN.jsxs)("div", {
                        className: KN()("DocsNavItem", {
                          Active: NN.id === (null === zN || void 0 === zN ? void 0 : zN.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          On(NN.id)
                        },
                        children: [(0, LN.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: NN.title
                        }), NN.subsections && NN.id === (null === zN || void 0 === zN ? void 0 : zN.id) && IN && (0, LN.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, LN.jsx)(hN.d, {
                            name: "angle-down"
                          })
                        }), NN.subsections && (NN.id !== (null === zN || void 0 === zN ? void 0 : zN.id) || !IN) && (0, LN.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, LN.jsx)(hN.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      eN = gN[NN.id];
                    return (0, LN.jsxs)(tN.Fragment, {
                      children: [eN && (0, LN.jsx)(XN.i, {
                        tutorial: "docsOverview",
                        step: eN.tabStep,
                        text: qN(eN.tabText),
                        enabled: bN,
                        placement: "left",
                        waitForClick: !0,
                        children: nN
                      }), !eN && nN, IN && NN.subsections && NN.id === (null === zN || void 0 === zN ? void 0 : zN.id) && NN.subsections.map((NN => (0, LN.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Vn(NN)
                        },
                        children: NN
                      }, NN)))]
                    }, NN.id)
                  }))
                }), (0, LN.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, LN.jsx)(RN.g, {
                    tooltipInner: qN("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, LN.jsx)(HN.f, {
                      className: "DocsSidebarButton",
                      onClick: wN,
                      children: qN("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, LN.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Hn
              }), (0, LN.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [mN && nn > 0 && (0, LN.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, LN.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [MN + 1, " / ", nn]
                  }), (0, LN.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tn(-1)
                    },
                    children: "\u25b2"
                  }), (0, LN.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      tn(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, LN.jsx)("div", {
                  className: "DocsContent",
                  ref: oN,
                  dangerouslySetInnerHTML: {
                    __html: Nn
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
for (const NN in modules) Object.freeze(modules[NN]);