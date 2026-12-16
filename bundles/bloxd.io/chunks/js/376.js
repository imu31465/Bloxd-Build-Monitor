export const id = 376;
export const ids = [376];
export const modules = {
  55561: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => Aw
    });
    var Fw = Uw(76),
      Dw = Uw(7704),
      uw = Uw(2289),
      jw = Uw(1390),
      pw = Uw.n(jw),
      ow = Uw(1943),
      Lw = Uw(1527),
      Kw = Uw(7688),
      tw = Uw(7698),
      ew = Uw(7701),
      Qw = Uw(1428);

    function hw(ww) {
      return ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Kw.d.registerLanguage("javascript", tw.b), Kw.d.registerLanguage("typescript", ew.e);

    function Ew(ww, Pw) {
      const Uw = hw(ww).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Pw}" title="${Uw}" aria-label="${Uw}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Zw(ww, Pw) {
      const Uw = [],
        Fw = ww.toLowerCase(),
        Dw = Pw.toLowerCase();
      let uw = 0;
      for (; uw < ww.length;) {
        const jw = Fw.indexOf(Dw, uw);
        if (-1 === jw) {
          Uw.push(ww.slice(uw));
          break
        }
        jw > uw && Uw.push(ww.slice(uw, jw)), Uw.push((0, Qw.jsx)("mark", {
          className: "DocsHighlight",
          children: ww.slice(jw, jw + Pw.length)
        }, jw)), uw = jw + Pw.length
      }
      return Uw
    }
    var gw = Uw(1853),
      Ww = Uw(1825),
      nw = Uw(38232),
      sw = Uw(38238);
    const aw = {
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
      Aw = (0, Fw.memo)((function(ww) {
        var Pw, Uw, jw, tw, ew, Aw, lw;
        let {
          popOutDocs: dw,
          hideDocs: Hw,
          tutorialEnabled: qw
        } = ww;
        const [Mw, mw] = (0, Fw.useState)(Dw.d[0].id), fw = (0, Fw.useRef)(null), Bw = (0, Fw.useRef)(null), [zw, Yw] = (0, Fw.useState)(""), [Sw, iw] = (0, Fw.useState)(0), [kw, xw] = (0, Fw.useState)(null), [Gw, vw] = (0, Fw.useState)(!1), [Cw, yw] = (0, Fw.useState)(160), Rw = (0, Fw.useRef)(!1), Ow = (0, Fw.useRef)(null), Tw = (0, nw.k)("docsOverview"), [Jw, Vw] = (0, Fw.useState)(0), rw = Object.values(aw).some((ww => (null === ww || void 0 === ww ? void 0 : ww.tabStep) === Tw));
        (0, Fw.useEffect)((() => {
          rw && zw.length > 0 && (Yw(""), Vw((ww => ww + 1)))
        }), [rw, zw]);
        const Iw = zw.length > 0,
          Xw = (0, Fw.useMemo)((() => function(ww) {
            if (!ww) return [];
            const Pw = ww.toLowerCase(),
              Uw = [];
            for (const Fw of Dw.d) {
              const ww = Fw.content.toLowerCase();
              let Dw = 0,
                uw = -1,
                jw = 0,
                pw = ww.indexOf(Pw, jw);
              for (; - 1 !== pw;) - 1 === uw && (uw = pw), Dw++, jw = pw + Pw.length, pw = ww.indexOf(Pw, jw);
              if (0 === Dw) continue;
              const ow = Math.max(0, uw - 40),
                Lw = Math.min(Fw.content.length, uw + Pw.length + 40),
                Kw = (ow > 0 ? "..." : "") + Fw.content.slice(ow, Lw).replace(/\n/g, " ") + (Lw < Fw.content.length ? "..." : "");
              Uw.push({
                doc: Fw,
                matchCount: Dw,
                snippet: Kw
              })
            }
            return Uw.sort(((ww, Pw) => Pw.matchCount - ww.matchCount)), Uw
          }(zw)), [zw]),
          Nw = Iw ? null !== (Pw = null !== (Uw = null === (jw = Xw.find((ww => ww.doc.id === Mw))) || void 0 === jw ? void 0 : jw.doc) && void 0 !== Uw ? Uw : null === (tw = Xw[0]) || void 0 === tw ? void 0 : tw.doc) && void 0 !== Pw ? Pw : null : null !== (ew = Dw.d.find((ww => ww.id === Mw))) && void 0 !== ew ? ew : Dw.d[0],
          {
            t: bw
          } = (0, Lw.F)(),
          wP = bw("codeEditor:copySnippet"),
          PP = (0, Fw.useMemo)((() => Nw ? function(ww, Pw, Uw, Fw) {
            let Dw = Pw;
            Dw = Dw.replace(/\r\n/g, "\n");
            const uw = [];
            Dw = Dw.replace(/```(\w*)\n([\s\S]*?)```/g, ((ww, Pw, Fw) => {
              const Dw = uw.length;
              let jw = hw(Fw);
              try {
                jw = Kw.d.highlight(Fw.trimEnd(), {
                  language: Pw
                }).value
              } catch (pw) {
                console.warn("Could not highlight documentation code block", pw)
              }
              return uw.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Pw}"><code>${jw}</code></pre>${Ew(Uw,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Dw}\0`
            })), Dw = Dw.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Pw, Fw, Dw) => {
              const jw = uw.length,
                pw = 2 === Fw.length ? Dw.replace(/^ (.*) $/, "$1") : Dw;
              let ow = hw(pw);
              try {
                "apiReference" !== ww && "callbacks" !== ww || (ow = Kw.d.highlight(pw.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Lw) {
                console.warn("Could not highlight documentation snippet", Lw)
              }
              return uw.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${ow}</code>${Ew(Uw,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${jw}\0`
            })), Dw = hw(Dw), Dw = Dw.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Dw = Dw.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Dw = Dw.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Dw = Dw.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Dw = Dw.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Dw = Dw.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ww, Pw, Uw) => Uw.startsWith("#") ? `<a class="DocsAnchor" data-id="${Uw}">${Pw}</a>` : `<a href="${Uw}" target="_blank" rel="noopener noreferrer">${Pw}</a>`)), Dw = Dw.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ww, Pw, Uw, Fw) => `<table class="DocsTable"><thead><tr>${Pw.split("|").slice(1,-1).map((ww=>`<th>${ww.trim()}</th>`)).join("")}</tr></thead><tbody>${Fw.trim().split("\n").map((ww=>`<tr>${ww.split("|").slice(1,-1).map((ww=>`<td>${ww.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Dw = Dw.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ww, Pw) => function(ww, Pw) {
              const Uw = "*" === Pw,
                Fw = [];
              for (const pw of ww.split("\n")) {
                const ww = pw.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ww && Fw.push({
                  indent: ww[1].replace(/\t/g, "  ").length,
                  content: ww[2]
                })
              }
              let Dw = "";
              const uw = [],
                jw = Uw ? "ol" : "ul";
              for (const {
                  indent: pw,
                  content: ow
                }
                of Fw) {
                for (; uw.length > 0 && pw < uw[uw.length - 1];) Dw += `</${jw}></li>`, uw.pop();
                (0 === uw.length || pw > uw[uw.length - 1]) && (uw.length > 0 && (Dw = Dw.replace(/<\/li>$/, "")), Dw += `<${jw} class="DocsList">`, uw.push(pw)), Dw += `<li class="DocsListItem">${ow}</li>`
              }
              for (; uw.length > 0;) Dw += `</${jw}>`, uw.pop(), uw.length > 0 && (Dw += "</li>");
              return Dw
            }(ww, Pw))), Dw = Dw.replace(/\n{2,}/g, "\n<br/>\n");
            for (let jw = 0; jw < uw.length; jw++) Dw = Dw.replace(`\0PLACEHOLDER_${jw}\0`, uw[jw]);
            if (Fw) {
              const ww = hw(Fw).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Pw = new RegExp(ww, "gi");
              Dw = Dw.replace(/([^<>]+)(?=<|$)/g, (ww => ww.replace(Pw, (ww => `<mark class="DocsHighlight">${ww}</mark>`))))
            }
            return Dw
          }(Nw.id, Nw.content, wP, Iw ? zw : void 0) : ""), [Nw, wP, Iw, zw]);
        (0, Fw.useEffect)((() => {
          const ww = Bw.current;
          if (!ww) return;
          const Pw = ww => {
            var Pw, Uw, Fw, Dw, uw;
            const jw = null === (Pw = (Uw = ww.target).closest) || void 0 === Pw ? void 0 : Pw.call(Uw, ".DocsCopyButton");
            if (!jw) return;
            ww.preventDefault(), ww.stopPropagation();
            const pw = null !== (Fw = null === (Dw = jw.parentElement) || void 0 === Dw || null === (uw = Dw.querySelector("code")) || void 0 === uw ? void 0 : uw.textContent) && void 0 !== Fw ? Fw : "";
            navigator.clipboard.writeText(pw.trimEnd()).then((() => {
              jw.classList.add("Copied"), setTimeout((() => {
                jw.classList.remove("Copied")
              }), 1500)
            })).catch((ww => {
              console.warn("Could not copy documentation code", ww)
            }))
          };
          return ww.addEventListener("click", Pw, !0), () => {
            ww.removeEventListener("click", Pw, !0)
          }
        }), []);
        const [UP, FP] = (0, Fw.useState)(0);
        (0, Fw.useEffect)((() => {
          if (!Iw || !Bw.current) return void FP(0);
          const ww = Bw.current.querySelectorAll(".DocsHighlight").length;
          FP(ww)
        }), [Iw, PP]), (0, Fw.useEffect)((() => {
          if (null === kw || !Bw.current) return;
          xw(null);
          const ww = Bw.current.querySelectorAll(".DocsHighlight");
          if (0 === ww.length) return;
          const Pw = Math.min(kw, ww.length - 1);
          iw(Pw), ww.forEach((ww => {
            ww.classList.remove("DocsHighlightActive")
          })), ww[Pw].classList.add("DocsHighlightActive"), ww[Pw].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [kw, PP]);
        const DP = (0, Fw.useCallback)((ww => {
            if (!Bw.current) return;
            const Pw = Bw.current.querySelectorAll(".DocsHighlight");
            if (0 === Pw.length) return;
            const Uw = (Sw + ww + Pw.length) % Pw.length;
            iw(Uw), xw(Uw)
          }), [Sw]),
          uP = (0, Fw.useCallback)((ww => {
            var Pw;
            const Uw = null === (Pw = aw[ww]) || void 0 === Pw ? void 0 : Pw.tabStep;
            Uw && Uw === Tw && (0, sw.f)(Uw), ww !== Mw ? (vw(!0), mw(ww), iw(0), Bw.current && (Bw.current.scrollTop = 0), Iw && xw(0)) : vw(!Gw)
          }), [Iw, Mw, Gw, Tw]),
          jP = (0, Fw.useCallback)((ww => {
            var Pw;
            const Uw = Array.from((null === (Pw = Bw.current) || void 0 === Pw ? void 0 : Pw.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Pw => {
              var Uw;
              return null === (Uw = Pw.textContent) || void 0 === Uw ? void 0 : Uw.includes(ww)
            }));
            Uw && Uw.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Bw]),
          pP = (0, Fw.useCallback)((ww => {
            var Pw, Uw;
            const Fw = null !== (Pw = null === (Uw = fw.current) || void 0 === Uw ? void 0 : Uw.clientWidth) && void 0 !== Pw ? Pw : window.innerWidth,
              Dw = Math.max(120, Fw - 200);
            return Math.min(Math.max(ww, 120), Dw)
          }), []),
          oP = (0, Fw.useCallback)((() => {
            var ww;
            Rw.current && (Rw.current = !1, null === (ww = fw.current) || void 0 === ww || ww.classList.remove("DocsSidebarResizing"))
          }), []),
          LP = (0, Fw.useCallback)((ww => {
            var Pw;
            ww.preventDefault(), Rw.current = !0, null === (Pw = fw.current) || void 0 === Pw || Pw.classList.add("DocsSidebarResizing")
          }), []);
        (0, Fw.useEffect)((() => {
          const ww = fw.current,
            Pw = ww => {
              if (!Rw.current || !fw.current) return;
              const Pw = fw.current.getBoundingClientRect().left;
              yw(pP(ww.clientX - Pw))
            };
          return window.addEventListener("mousemove", Pw), window.addEventListener("mouseup", oP), () => {
            window.removeEventListener("mousemove", Pw), window.removeEventListener("mouseup", oP), null === ww || void 0 === ww || ww.classList.remove("DocsSidebarResizing")
          }
        }), [pP, oP]);
        const KP = (0, Fw.useCallback)((ww => {
          if (ww) {
            const [Pw, Uw] = ww.slice(1).split("-");
            Uw && (Ow.current = {
              docId: Pw,
              subsection: Uw
            }), Pw && uP(Pw)
          }
        }), [uP]);
        (0, Fw.useEffect)((() => {
          const ww = Ow.current;
          ww && Mw === ww.docId && (setTimeout((() => {
            jP(ww.subsection)
          }), 0), Ow.current = null)
        })), (0, Fw.useEffect)((() => {
          if (!Bw.current) return;
          Bw.current.querySelectorAll("a.DocsAnchor").forEach((ww => {
            ww.addEventListener("click", (Pw => {
              Pw.preventDefault(), KP(ww.dataset.id)
            }))
          }))
        }), [Mw, KP]);
        const tP = Object.values(aw).find((ww => (null === ww || void 0 === ww ? void 0 : ww.pageStep) === Tw));
        return (0, Qw.jsx)(nw.j, {
          tutorial: "docsOverview",
          step: null !== (Aw = null === tP || void 0 === tP ? void 0 : tP.pageStep) && void 0 !== Aw ? Aw : "docsPanel",
          text: bw(null !== (lw = null === tP || void 0 === tP ? void 0 : tP.pageText) && void 0 !== lw ? lw : "codeEditor:tutorialDocsPanel"),
          enabled: qw,
          placement: "left",
          onPrevious: tP ? void 0 : Hw,
          children: (0, Qw.jsxs)("div", {
            className: "DocsPanel",
            ref: fw,
            children: [(0, Qw.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Qw.jsx)("span", {
                className: "DocsPanelTitle",
                children: bw("general:docs")
              })
            }), (0, Qw.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Qw.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Cw,
                  minWidth: Cw,
                  maxWidth: Cw
                },
                children: [(0, Qw.jsx)(uw.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ww => {
                    Yw(ww), iw(0), xw(0)
                  }
                }, Jw), (0, Qw.jsx)("div", {
                  className: "DocsNavList",
                  children: Iw ? Xw.map((ww => (0, Qw.jsxs)("div", {
                    className: pw()("DocsNavItem", "SearchResult", {
                      Active: ww.doc.id === (null === Nw || void 0 === Nw ? void 0 : Nw.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      uP(ww.doc.id)
                    },
                    children: [(0, Qw.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ww.doc.title, (0, Qw.jsx)("span", {
                        className: "SearchResultCount",
                        children: ww.matchCount
                      })]
                    }), (0, Qw.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Zw(ww.snippet, zw)
                    })]
                  }, ww.doc.id))) : Dw.d.map((ww => {
                    const Pw = (0, Qw.jsxs)("div", {
                        className: pw()("DocsNavItem", {
                          Active: ww.id === (null === Nw || void 0 === Nw ? void 0 : Nw.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          uP(ww.id)
                        },
                        children: [(0, Qw.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ww.title
                        }), ww.subsections && ww.id === (null === Nw || void 0 === Nw ? void 0 : Nw.id) && Gw && (0, Qw.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Qw.jsx)(gw.b, {
                            name: "angle-down"
                          })
                        }), ww.subsections && (ww.id !== (null === Nw || void 0 === Nw ? void 0 : Nw.id) || !Gw) && (0, Qw.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Qw.jsx)(gw.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Uw = aw[ww.id];
                    return (0, Qw.jsxs)(Fw.Fragment, {
                      children: [Uw && (0, Qw.jsx)(nw.j, {
                        tutorial: "docsOverview",
                        step: Uw.tabStep,
                        text: bw(Uw.tabText),
                        enabled: qw,
                        placement: "left",
                        waitForClick: !0,
                        children: Pw
                      }), !Uw && Pw, Gw && ww.subsections && ww.id === (null === Nw || void 0 === Nw ? void 0 : Nw.id) && ww.subsections.map((ww => (0, Qw.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          jP(ww)
                        },
                        children: ww
                      }, ww)))]
                    }, ww.id)
                  }))
                }), (0, Qw.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Qw.jsx)(Ww.f, {
                    tooltipInner: bw("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Qw.jsx)(ow.g, {
                      className: "DocsSidebarButton",
                      onClick: dw,
                      children: bw("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Qw.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: LP
              }), (0, Qw.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Iw && UP > 0 && (0, Qw.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Qw.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Sw + 1, " / ", UP]
                  }), (0, Qw.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      DP(-1)
                    },
                    children: "\u25b2"
                  }), (0, Qw.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      DP(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Qw.jsx)("div", {
                  className: "DocsContent",
                  ref: Bw,
                  dangerouslySetInnerHTML: {
                    __html: PP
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
for (const ww in modules) Object.freeze(modules[ww]);