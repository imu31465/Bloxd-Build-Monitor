export const id = 634;
export const ids = [634];
export const modules = {
  54867: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => bF
    });
    var HF = pF(51),
      oF = pF(6014),
      vF = pF(1920),
      WF = pF(1233),
      tF = pF.n(WF),
      KF = pF(1665),
      zF = pF(1314),
      CF = pF(5996),
      qF = pF(6004),
      gF = pF(6012),
      iF = pF(1429);

    function lF(FF) {
      return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    CF.e.registerLanguage("javascript", qF.e), CF.e.registerLanguage("typescript", gF.d);

    function sF(FF, jF) {
      const pF = lF(FF).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${jF}" title="${pF}" aria-label="${pF}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function ZF(FF, jF) {
      const pF = [],
        HF = FF.toLowerCase(),
        oF = jF.toLowerCase();
      let vF = 0;
      for (; vF < FF.length;) {
        const WF = HF.indexOf(oF, vF);
        if (-1 === WF) {
          pF.push(FF.slice(vF));
          break
        }
        WF > vF && pF.push(FF.slice(vF, WF)), pF.push((0, iF.jsx)("mark", {
          className: "DocsHighlight",
          children: FF.slice(WF, WF + jF.length)
        }, WF)), vF = WF + jF.length
      }
      return pF
    }
    var yF = pF(1550),
      JF = pF(1587),
      RF = pF(39224),
      DF = pF(39233);
    const hF = {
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
      bF = (0, HF.memo)((function(FF) {
        var jF, pF, WF, qF, gF, bF, OF;
        let {
          popOutDocs: YF,
          hideDocs: XF,
          tutorialEnabled: QF
        } = FF;
        const [mF, IF] = (0, HF.useState)(oF.d[0].id), MF = (0, HF.useRef)(null), TF = (0, HF.useRef)(null), [LF, xF] = (0, HF.useState)(""), [fF, aF] = (0, HF.useState)(0), [VF, EF] = (0, HF.useState)(null), [dF, nF] = (0, HF.useState)(!1), [BF, AF] = (0, HF.useState)(160), UF = (0, HF.useRef)(!1), eF = (0, HF.useRef)(null), GF = (0, RF.o)("docsOverview"), [SF, wF] = (0, HF.useState)(0), cF = Object.values(hF).some((FF => (null === FF || void 0 === FF ? void 0 : FF.tabStep) === GF));
        (0, HF.useEffect)((() => {
          cF && LF.length > 0 && (xF(""), wF((FF => FF + 1)))
        }), [cF, LF]);
        const uF = LF.length > 0,
          rF = (0, HF.useMemo)((() => function(FF) {
            if (!FF) return [];
            const jF = FF.toLowerCase(),
              pF = [];
            for (const HF of oF.d) {
              const FF = HF.content.toLowerCase();
              let oF = 0,
                vF = -1,
                WF = 0,
                tF = FF.indexOf(jF, WF);
              for (; - 1 !== tF;) - 1 === vF && (vF = tF), oF++, WF = tF + jF.length, tF = FF.indexOf(jF, WF);
              if (0 === oF) continue;
              const KF = Math.max(0, vF - 40),
                zF = Math.min(HF.content.length, vF + jF.length + 40),
                CF = (KF > 0 ? "..." : "") + HF.content.slice(KF, zF).replace(/\n/g, " ") + (zF < HF.content.length ? "..." : "");
              pF.push({
                doc: HF,
                matchCount: oF,
                snippet: CF
              })
            }
            return pF.sort(((FF, jF) => jF.matchCount - FF.matchCount)), pF
          }(LF)), [LF]),
          kF = uF ? null !== (jF = null !== (pF = null === (WF = rF.find((FF => FF.doc.id === mF))) || void 0 === WF ? void 0 : WF.doc) && void 0 !== pF ? pF : null === (qF = rF[0]) || void 0 === qF ? void 0 : qF.doc) && void 0 !== jF ? jF : null : null !== (gF = oF.d.find((FF => FF.id === mF))) && void 0 !== gF ? gF : oF.d[0],
          {
            t: PF
          } = (0, zF.C)(),
          NF = PF("codeEditor:copySnippet"),
          Fj = (0, HF.useMemo)((() => kF ? function(FF, jF, pF, HF) {
            let oF = jF;
            oF = oF.replace(/\r\n/g, "\n");
            const vF = [];
            oF = oF.replace(/```(\w*)\n([\s\S]*?)```/g, ((FF, jF, HF) => {
              const oF = vF.length;
              let WF = lF(HF);
              try {
                WF = CF.e.highlight(HF.trimEnd(), {
                  language: jF
                }).value
              } catch (tF) {
                console.warn("Could not highlight documentation code block", tF)
              }
              return vF.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${jF}"><code>${WF}</code></pre>${sF(pF,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${oF}\0`
            })), oF = oF.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((jF, HF, oF) => {
              const WF = vF.length,
                tF = 2 === HF.length ? oF.replace(/^ (.*) $/, "$1") : oF;
              let KF = lF(tF);
              try {
                "apiReference" !== FF && "callbacks" !== FF || (KF = CF.e.highlight(tF.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (zF) {
                console.warn("Could not highlight documentation snippet", zF)
              }
              return vF.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${KF}</code>${sF(pF,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${WF}\0`
            })), oF = lF(oF), oF = oF.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), oF = oF.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), oF = oF.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), oF = oF.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), oF = oF.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), oF = oF.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((FF, jF, pF) => pF.startsWith("#") ? `<a class="DocsAnchor" data-id="${pF}">${jF}</a>` : `<a href="${pF}" target="_blank" rel="noopener noreferrer">${jF}</a>`)), oF = oF.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((FF, jF, pF, HF) => `<table class="DocsTable"><thead><tr>${jF.split("|").slice(1,-1).map((FF=>`<th>${FF.trim()}</th>`)).join("")}</tr></thead><tbody>${HF.trim().split("\n").map((FF=>`<tr>${FF.split("|").slice(1,-1).map((FF=>`<td>${FF.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), oF = oF.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((FF, jF) => function(FF, jF) {
              const pF = "*" === jF,
                HF = [];
              for (const tF of FF.split("\n")) {
                const FF = tF.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                FF && HF.push({
                  indent: FF[1].replace(/\t/g, "  ").length,
                  content: FF[2]
                })
              }
              let oF = "";
              const vF = [],
                WF = pF ? "ol" : "ul";
              for (const {
                  indent: tF,
                  content: KF
                }
                of HF) {
                for (; vF.length > 0 && tF < vF[vF.length - 1];) oF += `</${WF}></li>`, vF.pop();
                (0 === vF.length || tF > vF[vF.length - 1]) && (vF.length > 0 && (oF = oF.replace(/<\/li>$/, "")), oF += `<${WF} class="DocsList">`, vF.push(tF)), oF += `<li class="DocsListItem">${KF}</li>`
              }
              for (; vF.length > 0;) oF += `</${WF}>`, vF.pop(), vF.length > 0 && (oF += "</li>");
              return oF
            }(FF, jF))), oF = oF.replace(/\n{2,}/g, "\n<br/>\n");
            for (let WF = 0; WF < vF.length; WF++) oF = oF.replace(`\0PLACEHOLDER_${WF}\0`, vF[WF]);
            if (HF) {
              const FF = lF(HF).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                jF = new RegExp(FF, "gi");
              oF = oF.replace(/([^<>]+)(?=<|$)/g, (FF => FF.replace(jF, (FF => `<mark class="DocsHighlight">${FF}</mark>`))))
            }
            return oF
          }(kF.id, kF.content, NF, uF ? LF : void 0) : ""), [kF, NF, uF, LF]);
        (0, HF.useEffect)((() => {
          const FF = TF.current;
          if (!FF) return;
          const jF = FF => {
            var jF, pF, HF, oF, vF;
            const WF = null === (jF = (pF = FF.target).closest) || void 0 === jF ? void 0 : jF.call(pF, ".DocsCopyButton");
            if (!WF) return;
            FF.preventDefault(), FF.stopPropagation();
            const tF = null !== (HF = null === (oF = WF.parentElement) || void 0 === oF || null === (vF = oF.querySelector("code")) || void 0 === vF ? void 0 : vF.textContent) && void 0 !== HF ? HF : "";
            navigator.clipboard.writeText(tF.trimEnd()).then((() => {
              WF.classList.add("Copied"), setTimeout((() => {
                WF.classList.remove("Copied")
              }), 1500)
            })).catch((FF => {
              console.warn("Could not copy documentation code", FF)
            }))
          };
          return FF.addEventListener("click", jF, !0), () => {
            FF.removeEventListener("click", jF, !0)
          }
        }), []);
        const [jj, pj] = (0, HF.useState)(0);
        (0, HF.useEffect)((() => {
          if (!uF || !TF.current) return void pj(0);
          const FF = TF.current.querySelectorAll(".DocsHighlight").length;
          pj(FF)
        }), [uF, Fj]), (0, HF.useEffect)((() => {
          if (null === VF || !TF.current) return;
          EF(null);
          const FF = TF.current.querySelectorAll(".DocsHighlight");
          if (0 === FF.length) return;
          const jF = Math.min(VF, FF.length - 1);
          aF(jF), FF.forEach((FF => {
            FF.classList.remove("DocsHighlightActive")
          })), FF[jF].classList.add("DocsHighlightActive"), FF[jF].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [VF, Fj]);
        const Hj = (0, HF.useCallback)((FF => {
            if (!TF.current) return;
            const jF = TF.current.querySelectorAll(".DocsHighlight");
            if (0 === jF.length) return;
            const pF = (fF + FF + jF.length) % jF.length;
            aF(pF), EF(pF)
          }), [fF]),
          oj = (0, HF.useCallback)((FF => {
            var jF;
            const pF = null === (jF = hF[FF]) || void 0 === jF ? void 0 : jF.tabStep;
            pF && pF === GF && (0, DF.e)(pF), FF !== mF ? (nF(!0), IF(FF), aF(0), TF.current && (TF.current.scrollTop = 0), uF && EF(0)) : nF(!dF)
          }), [uF, mF, dF, GF]),
          vj = (0, HF.useCallback)((FF => {
            var jF;
            const pF = Array.from((null === (jF = TF.current) || void 0 === jF ? void 0 : jF.querySelectorAll(".DocsH2, .DocsH3")) || []).find((jF => {
              var pF;
              return null === (pF = jF.textContent) || void 0 === pF ? void 0 : pF.includes(FF)
            }));
            pF && pF.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [TF]),
          Wj = (0, HF.useCallback)((FF => {
            var jF, pF;
            const HF = null !== (jF = null === (pF = MF.current) || void 0 === pF ? void 0 : pF.clientWidth) && void 0 !== jF ? jF : window.innerWidth,
              oF = Math.max(120, HF - 200);
            return Math.min(Math.max(FF, 120), oF)
          }), []),
          tj = (0, HF.useCallback)((() => {
            var FF;
            UF.current && (UF.current = !1, null === (FF = MF.current) || void 0 === FF || FF.classList.remove("DocsSidebarResizing"))
          }), []),
          Kj = (0, HF.useCallback)((FF => {
            var jF;
            FF.preventDefault(), UF.current = !0, null === (jF = MF.current) || void 0 === jF || jF.classList.add("DocsSidebarResizing")
          }), []);
        (0, HF.useEffect)((() => {
          const FF = MF.current,
            jF = FF => {
              if (!UF.current || !MF.current) return;
              const jF = MF.current.getBoundingClientRect().left;
              AF(Wj(FF.clientX - jF))
            };
          return window.addEventListener("mousemove", jF), window.addEventListener("mouseup", tj), () => {
            window.removeEventListener("mousemove", jF), window.removeEventListener("mouseup", tj), null === FF || void 0 === FF || FF.classList.remove("DocsSidebarResizing")
          }
        }), [Wj, tj]);
        const zj = (0, HF.useCallback)((FF => {
          if (FF) {
            const [jF, pF] = FF.slice(1).split("-");
            pF && (eF.current = {
              docId: jF,
              subsection: pF
            }), jF && oj(jF)
          }
        }), [oj]);
        (0, HF.useEffect)((() => {
          const FF = eF.current;
          FF && mF === FF.docId && (setTimeout((() => {
            vj(FF.subsection)
          }), 0), eF.current = null)
        })), (0, HF.useEffect)((() => {
          if (!TF.current) return;
          TF.current.querySelectorAll("a.DocsAnchor").forEach((FF => {
            FF.addEventListener("click", (jF => {
              jF.preventDefault(), zj(FF.dataset.id)
            }))
          }))
        }), [mF, zj]);
        const Cj = Object.values(hF).find((FF => (null === FF || void 0 === FF ? void 0 : FF.pageStep) === GF));
        return (0, iF.jsx)(RF.l, {
          tutorial: "docsOverview",
          step: null !== (bF = null === Cj || void 0 === Cj ? void 0 : Cj.pageStep) && void 0 !== bF ? bF : "docsPanel",
          text: PF(null !== (OF = null === Cj || void 0 === Cj ? void 0 : Cj.pageText) && void 0 !== OF ? OF : "codeEditor:tutorialDocsPanel"),
          enabled: QF,
          placement: "left",
          onPrevious: Cj ? void 0 : XF,
          children: (0, iF.jsxs)("div", {
            className: "DocsPanel",
            ref: MF,
            children: [(0, iF.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, iF.jsx)("span", {
                className: "DocsPanelTitle",
                children: PF("general:docs")
              })
            }), (0, iF.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, iF.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: BF,
                  minWidth: BF,
                  maxWidth: BF
                },
                children: [(0, iF.jsx)(vF.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: FF => {
                    xF(FF), aF(0), EF(0)
                  }
                }, SF), (0, iF.jsx)("div", {
                  className: "DocsNavList",
                  children: uF ? rF.map((FF => (0, iF.jsxs)("div", {
                    className: tF()("DocsNavItem", "SearchResult", {
                      Active: FF.doc.id === (null === kF || void 0 === kF ? void 0 : kF.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      oj(FF.doc.id)
                    },
                    children: [(0, iF.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [FF.doc.title, (0, iF.jsx)("span", {
                        className: "SearchResultCount",
                        children: FF.matchCount
                      })]
                    }), (0, iF.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: ZF(FF.snippet, LF)
                    })]
                  }, FF.doc.id))) : oF.d.map((FF => {
                    const jF = (0, iF.jsxs)("div", {
                        className: tF()("DocsNavItem", {
                          Active: FF.id === (null === kF || void 0 === kF ? void 0 : kF.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          oj(FF.id)
                        },
                        children: [(0, iF.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: FF.title
                        }), FF.subsections && FF.id === (null === kF || void 0 === kF ? void 0 : kF.id) && dF && (0, iF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, iF.jsx)(yF.e, {
                            name: "angle-down"
                          })
                        }), FF.subsections && (FF.id !== (null === kF || void 0 === kF ? void 0 : kF.id) || !dF) && (0, iF.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, iF.jsx)(yF.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      pF = hF[FF.id];
                    return (0, iF.jsxs)(HF.Fragment, {
                      children: [pF && (0, iF.jsx)(RF.l, {
                        tutorial: "docsOverview",
                        step: pF.tabStep,
                        text: PF(pF.tabText),
                        enabled: QF,
                        placement: "left",
                        waitForClick: !0,
                        children: jF
                      }), !pF && jF, dF && FF.subsections && FF.id === (null === kF || void 0 === kF ? void 0 : kF.id) && FF.subsections.map((FF => (0, iF.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vj(FF)
                        },
                        children: FF
                      }, FF)))]
                    }, FF.id)
                  }))
                }), (0, iF.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, iF.jsx)(JF.f, {
                    tooltipInner: PF("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, iF.jsx)(KF.f, {
                      className: "DocsSidebarButton",
                      onClick: YF,
                      children: PF("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, iF.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Kj
              }), (0, iF.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [uF && jj > 0 && (0, iF.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, iF.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [fF + 1, " / ", jj]
                  }), (0, iF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Hj(-1)
                    },
                    children: "\u25b2"
                  }), (0, iF.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Hj(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, iF.jsx)("div", {
                  className: "DocsContent",
                  ref: TF,
                  dangerouslySetInnerHTML: {
                    __html: Fj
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