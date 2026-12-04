export const id = 653;
export const ids = [653];
export const modules = {
  56118: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => pF
    });
    var KF = IF(83),
      sF = IF(6453),
      AF = IF(1955),
      uF = IF(1294),
      iF = IF.n(uF),
      bF = IF(1714),
      oF = IF(1393),
      rF = IF(6428),
      GF = IF(6444),
      kF = IF(6447),
      QF = IF(1490);

    function YF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    rF.c.registerLanguage("javascript", GF.b), rF.c.registerLanguage("typescript", kF.e);

    function zF(FF, cF) {
      const IF = YF(FF).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${cF}" title="${IF}" aria-label="${IF}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function BF(FF, cF) {
      const IF = [],
        KF = FF.toLowerCase(),
        sF = cF.toLowerCase();
      let AF = 0;
      for (; AF < FF.length;) {
        const uF = KF.indexOf(sF, AF);
        if (-1 === uF) {
          IF.push(FF.slice(AF));
          break
        }
        uF > AF && IF.push(FF.slice(AF, uF)), IF.push((0, QF.jsx)("mark", {
          className: "DocsHighlight",
          children: FF.slice(uF, uF + cF.length)
        }, uF)), AF = uF + cF.length
      }
      return IF
    }
    var JF = IF(1625),
      SF = IF(1600),
      VF = IF(39891),
      tF = IF(39894);
    const RF = {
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
      pF = (0, KF.memo)((function(FF) {
        var cF, IF, uF, GF, kF, pF, fF;
        let {
          popOutDocs: MF,
          hideDocs: eF,
          tutorialEnabled: DF
        } = FF;
        const [LF, CF] = (0, KF.useState)(sF.e[0].id), xF = (0, KF.useRef)(null), aF = (0, KF.useRef)(null), [qF, PF] = (0, KF.useState)(""), [TF, dF] = (0, KF.useState)(0), [XF, yF] = (0, KF.useState)(null), [lF, HF] = (0, KF.useState)(!1), [OF, UF] = (0, KF.useState)(160), hF = (0, KF.useRef)(!1), mF = (0, KF.useRef)(null), nF = (0, VF.i)("docsOverview"), [ZF, jF] = (0, KF.useState)(0), NF = Object.values(RF).some((FF => (null === FF || void 0 === FF ? void 0 : FF.tabStep) === nF));
        (0, KF.useEffect)((() => {
          NF && qF.length > 0 && (PF(""), jF((FF => FF + 1)))
        }), [NF, qF]);
        const wF = qF.length > 0,
          EF = (0, KF.useMemo)((() => function(FF) {
            if (!FF) return [];
            const cF = FF.toLowerCase(),
              IF = [];
            for (const KF of sF.e) {
              const FF = KF.content.toLowerCase();
              let sF = 0,
                AF = -1,
                uF = 0,
                iF = FF.indexOf(cF, uF);
              for (; - 1 !== iF;) - 1 === AF && (AF = iF), sF++, uF = iF + cF.length, iF = FF.indexOf(cF, uF);
              if (0 === sF) continue;
              const bF = Math.max(0, AF - 40),
                oF = Math.min(KF.content.length, AF + cF.length + 40),
                rF = (bF > 0 ? "..." : "") + KF.content.slice(bF, oF).replace(/\n/g, " ") + (oF < KF.content.length ? "..." : "");
              IF.push({
                doc: KF,
                matchCount: sF,
                snippet: rF
              })
            }
            return IF.sort(((FF, cF) => cF.matchCount - FF.matchCount)), IF
          }(qF)), [qF]),
          gF = wF ? null !== (cF = null !== (IF = null === (uF = EF.find((FF => FF.doc.id === LF))) || void 0 === uF ? void 0 : uF.doc) && void 0 !== IF ? IF : null === (GF = EF[0]) || void 0 === GF ? void 0 : GF.doc) && void 0 !== cF ? cF : null : null !== (kF = sF.e.find((FF => FF.id === LF))) && void 0 !== kF ? kF : sF.e[0],
          {
            t: WF
          } = (0, oF.F)(),
          vF = WF("codeEditor:copySnippet"),
          Fc = (0, KF.useMemo)((() => gF ? function(FF, cF, IF, KF) {
            let sF = cF;
            sF = sF.replace(/\r\n/g, "\n");
            const AF = [];
            sF = sF.replace(/```(\w*)\n([\s\S]*?)```/g, ((FF, cF, KF) => {
              const sF = AF.length;
              let uF = YF(KF);
              try {
                uF = rF.c.highlight(KF.trimEnd(), {
                  language: cF
                }).value
              } catch (iF) {
                console.warn("Could not highlight documentation code block", iF)
              }
              return AF.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${cF}"><code>${uF}</code></pre>${zF(IF,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${sF}\0`
            })), sF = sF.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((cF, KF, sF) => {
              const uF = AF.length,
                iF = 2 === KF.length ? sF.replace(/^ (.*) $/, "$1") : sF;
              let bF = YF(iF);
              try {
                "apiReference" !== FF && "callbacks" !== FF || (bF = rF.c.highlight(iF.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (oF) {
                console.warn("Could not highlight documentation snippet", oF)
              }
              return AF.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${bF}</code>${zF(IF,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${uF}\0`
            })), sF = YF(sF), sF = sF.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), sF = sF.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), sF = sF.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), sF = sF.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), sF = sF.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), sF = sF.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((FF, cF, IF) => IF.startsWith("#") ? `<a class="DocsAnchor" data-id="${IF}">${cF}</a>` : `<a href="${IF}" target="_blank" rel="noopener noreferrer">${cF}</a>`)), sF = sF.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((FF, cF, IF, KF) => `<table class="DocsTable"><thead><tr>${cF.split("|").slice(1,-1).map((FF=>`<th>${FF.trim()}</th>`)).join("")}</tr></thead><tbody>${KF.trim().split("\n").map((FF=>`<tr>${FF.split("|").slice(1,-1).map((FF=>`<td>${FF.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), sF = sF.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((FF, cF) => function(FF, cF) {
              const IF = "*" === cF,
                KF = [];
              for (const iF of FF.split("\n")) {
                const FF = iF.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                FF && KF.push({
                  indent: FF[1].replace(/\t/g, "  ").length,
                  content: FF[2]
                })
              }
              let sF = "";
              const AF = [],
                uF = IF ? "ol" : "ul";
              for (const {
                  indent: iF,
                  content: bF
                }
                of KF) {
                for (; AF.length > 0 && iF < AF[AF.length - 1];) sF += `</${uF}></li>`, AF.pop();
                (0 === AF.length || iF > AF[AF.length - 1]) && (AF.length > 0 && (sF = sF.replace(/<\/li>$/, "")), sF += `<${uF} class="DocsList">`, AF.push(iF)), sF += `<li class="DocsListItem">${bF}</li>`
              }
              for (; AF.length > 0;) sF += `</${uF}>`, AF.pop(), AF.length > 0 && (sF += "</li>");
              return sF
            }(FF, cF))), sF = sF.replace(/\n{2,}/g, "\n<br/>\n");
            for (let uF = 0; uF < AF.length; uF++) sF = sF.replace(`\0PLACEHOLDER_${uF}\0`, AF[uF]);
            if (KF) {
              const FF = YF(KF).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                cF = new RegExp(FF, "gi");
              sF = sF.replace(/([^<>]+)(?=<|$)/g, (FF => FF.replace(cF, (FF => `<mark class="DocsHighlight">${FF}</mark>`))))
            }
            return sF
          }(gF.id, gF.content, vF, wF ? qF : void 0) : ""), [gF, vF, wF, qF]);
        (0, KF.useEffect)((() => {
          const FF = aF.current;
          if (!FF) return;
          const cF = FF => {
            var cF, IF, KF, sF, AF;
            const uF = null === (cF = (IF = FF.target).closest) || void 0 === cF ? void 0 : cF.call(IF, ".DocsCopyButton");
            if (!uF) return;
            FF.preventDefault(), FF.stopPropagation();
            const iF = null !== (KF = null === (sF = uF.parentElement) || void 0 === sF || null === (AF = sF.querySelector("code")) || void 0 === AF ? void 0 : AF.textContent) && void 0 !== KF ? KF : "";
            navigator.clipboard.writeText(iF.trimEnd()).then((() => {
              uF.classList.add("Copied"), setTimeout((() => {
                uF.classList.remove("Copied")
              }), 1500)
            })).catch((FF => {
              console.warn("Could not copy documentation code", FF)
            }))
          };
          return FF.addEventListener("click", cF, !0), () => {
            FF.removeEventListener("click", cF, !0)
          }
        }), []);
        const [cc, Ic] = (0, KF.useState)(0);
        (0, KF.useEffect)((() => {
          if (!wF || !aF.current) return void Ic(0);
          const FF = aF.current.querySelectorAll(".DocsHighlight").length;
          Ic(FF)
        }), [wF, Fc]), (0, KF.useEffect)((() => {
          if (null === XF || !aF.current) return;
          yF(null);
          const FF = aF.current.querySelectorAll(".DocsHighlight");
          if (0 === FF.length) return;
          const cF = Math.min(XF, FF.length - 1);
          dF(cF), FF.forEach((FF => {
            FF.classList.remove("DocsHighlightActive")
          })), FF[cF].classList.add("DocsHighlightActive"), FF[cF].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [XF, Fc]);
        const Kc = (0, KF.useCallback)((FF => {
            if (!aF.current) return;
            const cF = aF.current.querySelectorAll(".DocsHighlight");
            if (0 === cF.length) return;
            const IF = (TF + FF + cF.length) % cF.length;
            dF(IF), yF(IF)
          }), [TF]),
          sc = (0, KF.useCallback)((FF => {
            var cF;
            const IF = null === (cF = RF[FF]) || void 0 === cF ? void 0 : cF.tabStep;
            IF && IF === nF && (0, tF.d)(IF), FF !== LF ? (HF(!0), CF(FF), dF(0), aF.current && (aF.current.scrollTop = 0), wF && yF(0)) : HF(!lF)
          }), [wF, LF, lF, nF]),
          Ac = (0, KF.useCallback)((FF => {
            var cF;
            const IF = Array.from((null === (cF = aF.current) || void 0 === cF ? void 0 : cF.querySelectorAll(".DocsH2, .DocsH3")) || []).find((cF => {
              var IF;
              return null === (IF = cF.textContent) || void 0 === IF ? void 0 : IF.includes(FF)
            }));
            IF && IF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [aF]),
          uc = (0, KF.useCallback)((FF => {
            var cF, IF;
            const KF = null !== (cF = null === (IF = xF.current) || void 0 === IF ? void 0 : IF.clientWidth) && void 0 !== cF ? cF : window.innerWidth,
              sF = Math.max(120, KF - 200);
            return Math.min(Math.max(FF, 120), sF)
          }), []),
          ic = (0, KF.useCallback)((() => {
            var FF;
            hF.current && (hF.current = !1, null === (FF = xF.current) || void 0 === FF || FF.classList.remove("DocsSidebarResizing"))
          }), []),
          bc = (0, KF.useCallback)((FF => {
            var cF;
            FF.preventDefault(), hF.current = !0, null === (cF = xF.current) || void 0 === cF || cF.classList.add("DocsSidebarResizing")
          }), []);
        (0, KF.useEffect)((() => {
          const FF = xF.current,
            cF = FF => {
              if (!hF.current || !xF.current) return;
              const cF = xF.current.getBoundingClientRect().left;
              UF(uc(FF.clientX - cF))
            };
          return window.addEventListener("mousemove", cF), window.addEventListener("mouseup", ic), () => {
            window.removeEventListener("mousemove", cF), window.removeEventListener("mouseup", ic), null === FF || void 0 === FF || FF.classList.remove("DocsSidebarResizing")
          }
        }), [uc, ic]);
        const oc = (0, KF.useCallback)((FF => {
          if (FF) {
            const [cF, IF] = FF.slice(1).split("-");
            IF && (mF.current = {
              docId: cF,
              subsection: IF
            }), cF && sc(cF)
          }
        }), [sc]);
        (0, KF.useEffect)((() => {
          const FF = mF.current;
          FF && LF === FF.docId && (setTimeout((() => {
            Ac(FF.subsection)
          }), 0), mF.current = null)
        })), (0, KF.useEffect)((() => {
          if (!aF.current) return;
          aF.current.querySelectorAll("a.DocsAnchor").forEach((FF => {
            FF.addEventListener("click", (cF => {
              cF.preventDefault(), oc(FF.dataset.id)
            }))
          }))
        }), [LF, oc]);
        const rc = Object.values(RF).find((FF => (null === FF || void 0 === FF ? void 0 : FF.pageStep) === nF));
        return (0, QF.jsx)(VF.g, {
          tutorial: "docsOverview",
          step: null !== (pF = null === rc || void 0 === rc ? void 0 : rc.pageStep) && void 0 !== pF ? pF : "docsPanel",
          text: WF(null !== (fF = null === rc || void 0 === rc ? void 0 : rc.pageText) && void 0 !== fF ? fF : "codeEditor:tutorialDocsPanel"),
          enabled: DF,
          placement: "left",
          onPrevious: rc ? void 0 : eF,
          children: (0, QF.jsxs)("div", {
            className: "DocsPanel",
            ref: xF,
            children: [(0, QF.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, QF.jsx)("span", {
                className: "DocsPanelTitle",
                children: WF("general:docs")
              })
            }), (0, QF.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, QF.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: OF,
                  minWidth: OF,
                  maxWidth: OF
                },
                children: [(0, QF.jsx)(AF.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: FF => {
                    PF(FF), dF(0), yF(0)
                  }
                }, ZF), (0, QF.jsx)("div", {
                  className: "DocsNavList",
                  children: wF ? EF.map((FF => (0, QF.jsxs)("div", {
                    className: iF()("DocsNavItem", "SearchResult", {
                      Active: FF.doc.id === (null === gF || void 0 === gF ? void 0 : gF.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      sc(FF.doc.id)
                    },
                    children: [(0, QF.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [FF.doc.title, (0, QF.jsx)("span", {
                        className: "SearchResultCount",
                        children: FF.matchCount
                      })]
                    }), (0, QF.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: BF(FF.snippet, qF)
                    })]
                  }, FF.doc.id))) : sF.e.map((FF => {
                    const cF = (0, QF.jsxs)("div", {
                        className: iF()("DocsNavItem", {
                          Active: FF.id === (null === gF || void 0 === gF ? void 0 : gF.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          sc(FF.id)
                        },
                        children: [(0, QF.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: FF.title
                        }), FF.subsections && FF.id === (null === gF || void 0 === gF ? void 0 : gF.id) && lF && (0, QF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, QF.jsx)(JF.b, {
                            name: "angle-down"
                          })
                        }), FF.subsections && (FF.id !== (null === gF || void 0 === gF ? void 0 : gF.id) || !lF) && (0, QF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, QF.jsx)(JF.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      IF = RF[FF.id];
                    return (0, QF.jsxs)(KF.Fragment, {
                      children: [IF && (0, QF.jsx)(VF.g, {
                        tutorial: "docsOverview",
                        step: IF.tabStep,
                        text: WF(IF.tabText),
                        enabled: DF,
                        placement: "left",
                        waitForClick: !0,
                        children: cF
                      }), !IF && cF, lF && FF.subsections && FF.id === (null === gF || void 0 === gF ? void 0 : gF.id) && FF.subsections.map((FF => (0, QF.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Ac(FF)
                        },
                        children: FF
                      }, FF)))]
                    }, FF.id)
                  }))
                }), (0, QF.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, QF.jsx)(SF.h, {
                    tooltipInner: WF("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, QF.jsx)(bF.e, {
                      className: "DocsSidebarButton",
                      onClick: MF,
                      children: WF("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, QF.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: bc
              }), (0, QF.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [wF && cc > 0 && (0, QF.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, QF.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [TF + 1, " / ", cc]
                  }), (0, QF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Kc(-1)
                    },
                    children: "\u25b2"
                  }), (0, QF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Kc(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, QF.jsx)("div", {
                  className: "DocsContent",
                  ref: aF,
                  dangerouslySetInnerHTML: {
                    __html: Fc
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
for (const FF in modules) Object.freeze(modules[FF]);