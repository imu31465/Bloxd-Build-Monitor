export const id = 653;
export const ids = [653];
export const modules = {
  56183: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => us
    });
    var ks = ts(49),
      os = ts(6601),
      Es = ts(2025),
      Ps = ts(1325),
      Os = ts.n(Ps),
      zs = ts(1766),
      hs = ts(1428),
      ps = ts(6575),
      xs = ts(6589),
      Ds = ts(6595),
      qs = ts(1516);

    function fs(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    ps.d.registerLanguage("javascript", xs.d), ps.d.registerLanguage("typescript", Ds.b);

    function Hs(ss, Cs) {
      const ts = fs(ss).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Cs}" title="${ts}" aria-label="${ts}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ts(ss, Cs) {
      const ts = [],
        ks = ss.toLowerCase(),
        os = Cs.toLowerCase();
      let Es = 0;
      for (; Es < ss.length;) {
        const Ps = ks.indexOf(os, Es);
        if (-1 === Ps) {
          ts.push(ss.slice(Es));
          break
        }
        Ps > Es && ts.push(ss.slice(Es, Ps)), ts.push((0, qs.jsx)("mark", {
          className: "DocsHighlight",
          children: ss.slice(Ps, Ps + Cs.length)
        }, Ps)), Es = Ps + Cs.length
      }
      return ts
    }
    var Ms = ts(1679),
      ws = ts(1649),
      Xs = ts(39972),
      As = ts(39979);
    const Ss = {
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
      us = (0, ks.memo)((function(ss) {
        var Cs, ts, Ps, xs, Ds, us, ns;
        let {
          popOutDocs: vs,
          hideDocs: ls,
          tutorialEnabled: Vs
        } = ss;
        const [Gs, as] = (0, ks.useState)(os.d[0].id), Fs = (0, ks.useRef)(null), Bs = (0, ks.useRef)(null), [bs, cs] = (0, ks.useState)(""), [Ks, Rs] = (0, ks.useState)(0), [Ls, gs] = (0, ks.useState)(null), [Us, ys] = (0, ks.useState)(!1), [Ws, is] = (0, ks.useState)(160), rs = (0, ks.useRef)(!1), Zs = (0, ks.useRef)(null), Qs = (0, Xs.m)("docsOverview"), [Is, Ys] = (0, ks.useState)(0), ds = Object.values(Ss).some((ss => (null === ss || void 0 === ss ? void 0 : ss.tabStep) === Qs));
        (0, ks.useEffect)((() => {
          ds && bs.length > 0 && (cs(""), Ys((ss => ss + 1)))
        }), [ds, bs]);
        const es = bs.length > 0,
          Ns = (0, ks.useMemo)((() => function(ss) {
            if (!ss) return [];
            const Cs = ss.toLowerCase(),
              ts = [];
            for (const ks of os.d) {
              const ss = ks.content.toLowerCase();
              let os = 0,
                Es = -1,
                Ps = 0,
                Os = ss.indexOf(Cs, Ps);
              for (; - 1 !== Os;) - 1 === Es && (Es = Os), os++, Ps = Os + Cs.length, Os = ss.indexOf(Cs, Ps);
              if (0 === os) continue;
              const zs = Math.max(0, Es - 40),
                hs = Math.min(ks.content.length, Es + Cs.length + 40),
                ps = (zs > 0 ? "..." : "") + ks.content.slice(zs, hs).replace(/\n/g, " ") + (hs < ks.content.length ? "..." : "");
              ts.push({
                doc: ks,
                matchCount: os,
                snippet: ps
              })
            }
            return ts.sort(((ss, Cs) => Cs.matchCount - ss.matchCount)), ts
          }(bs)), [bs]),
          ms = es ? null !== (Cs = null !== (ts = null === (Ps = Ns.find((ss => ss.doc.id === Gs))) || void 0 === Ps ? void 0 : Ps.doc) && void 0 !== ts ? ts : null === (xs = Ns[0]) || void 0 === xs ? void 0 : xs.doc) && void 0 !== Cs ? Cs : null : null !== (Ds = os.d.find((ss => ss.id === Gs))) && void 0 !== Ds ? Ds : os.d[0],
          {
            t: sC
          } = (0, hs.F)(),
          CC = sC("codeEditor:copySnippet"),
          tC = (0, ks.useMemo)((() => ms ? function(ss, Cs, ts, ks) {
            let os = Cs;
            os = os.replace(/\r\n/g, "\n");
            const Es = [];
            os = os.replace(/```(\w*)\n([\s\S]*?)```/g, ((ss, Cs, ks) => {
              const os = Es.length;
              let Ps = fs(ks);
              try {
                Ps = ps.d.highlight(ks.trimEnd(), {
                  language: Cs
                }).value
              } catch (Os) {
                console.warn("Could not highlight documentation code block", Os)
              }
              return Es.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Cs}"><code>${Ps}</code></pre>${Hs(ts,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${os}\0`
            })), os = os.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Cs, ks, os) => {
              const Ps = Es.length,
                Os = 2 === ks.length ? os.replace(/^ (.*) $/, "$1") : os;
              let zs = fs(Os);
              try {
                "apiReference" !== ss && "callbacks" !== ss || (zs = ps.d.highlight(Os.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (hs) {
                console.warn("Could not highlight documentation snippet", hs)
              }
              return Es.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${zs}</code>${Hs(ts,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Ps}\0`
            })), os = fs(os), os = os.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), os = os.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), os = os.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), os = os.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), os = os.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), os = os.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ss, Cs, ts) => ts.startsWith("#") ? `<a class="DocsAnchor" data-id="${ts}">${Cs}</a>` : `<a href="${ts}" target="_blank" rel="noopener noreferrer">${Cs}</a>`)), os = os.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ss, Cs, ts, ks) => `<table class="DocsTable"><thead><tr>${Cs.split("|").slice(1,-1).map((ss=>`<th>${ss.trim()}</th>`)).join("")}</tr></thead><tbody>${ks.trim().split("\n").map((ss=>`<tr>${ss.split("|").slice(1,-1).map((ss=>`<td>${ss.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), os = os.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ss, Cs) => function(ss, Cs) {
              const ts = "*" === Cs,
                ks = [];
              for (const Os of ss.split("\n")) {
                const ss = Os.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ss && ks.push({
                  indent: ss[1].replace(/\t/g, "  ").length,
                  content: ss[2]
                })
              }
              let os = "";
              const Es = [],
                Ps = ts ? "ol" : "ul";
              for (const {
                  indent: Os,
                  content: zs
                }
                of ks) {
                for (; Es.length > 0 && Os < Es[Es.length - 1];) os += `</${Ps}></li>`, Es.pop();
                (0 === Es.length || Os > Es[Es.length - 1]) && (Es.length > 0 && (os = os.replace(/<\/li>$/, "")), os += `<${Ps} class="DocsList">`, Es.push(Os)), os += `<li class="DocsListItem">${zs}</li>`
              }
              for (; Es.length > 0;) os += `</${Ps}>`, Es.pop(), Es.length > 0 && (os += "</li>");
              return os
            }(ss, Cs))), os = os.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Ps = 0; Ps < Es.length; Ps++) os = os.replace(`\0PLACEHOLDER_${Ps}\0`, Es[Ps]);
            if (ks) {
              const ss = fs(ks).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Cs = new RegExp(ss, "gi");
              os = os.replace(/([^<>]+)(?=<|$)/g, (ss => ss.replace(Cs, (ss => `<mark class="DocsHighlight">${ss}</mark>`))))
            }
            return os
          }(ms.id, ms.content, CC, es ? bs : void 0) : ""), [ms, CC, es, bs]);
        (0, ks.useEffect)((() => {
          const ss = Bs.current;
          if (!ss) return;
          const Cs = ss => {
            var Cs, ts, ks, os, Es;
            const Ps = null === (Cs = (ts = ss.target).closest) || void 0 === Cs ? void 0 : Cs.call(ts, ".DocsCopyButton");
            if (!Ps) return;
            ss.preventDefault(), ss.stopPropagation();
            const Os = null !== (ks = null === (os = Ps.parentElement) || void 0 === os || null === (Es = os.querySelector("code")) || void 0 === Es ? void 0 : Es.textContent) && void 0 !== ks ? ks : "";
            navigator.clipboard.writeText(Os.trimEnd()).then((() => {
              Ps.classList.add("Copied"), setTimeout((() => {
                Ps.classList.remove("Copied")
              }), 1500)
            })).catch((ss => {
              console.warn("Could not copy documentation code", ss)
            }))
          };
          return ss.addEventListener("click", Cs, !0), () => {
            ss.removeEventListener("click", Cs, !0)
          }
        }), []);
        const [kC, oC] = (0, ks.useState)(0);
        (0, ks.useEffect)((() => {
          if (!es || !Bs.current) return void oC(0);
          const ss = Bs.current.querySelectorAll(".DocsHighlight").length;
          oC(ss)
        }), [es, tC]), (0, ks.useEffect)((() => {
          if (null === Ls || !Bs.current) return;
          gs(null);
          const ss = Bs.current.querySelectorAll(".DocsHighlight");
          if (0 === ss.length) return;
          const Cs = Math.min(Ls, ss.length - 1);
          Rs(Cs), ss.forEach((ss => {
            ss.classList.remove("DocsHighlightActive")
          })), ss[Cs].classList.add("DocsHighlightActive"), ss[Cs].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ls, tC]);
        const EC = (0, ks.useCallback)((ss => {
            if (!Bs.current) return;
            const Cs = Bs.current.querySelectorAll(".DocsHighlight");
            if (0 === Cs.length) return;
            const ts = (Ks + ss + Cs.length) % Cs.length;
            Rs(ts), gs(ts)
          }), [Ks]),
          PC = (0, ks.useCallback)((ss => {
            var Cs;
            const ts = null === (Cs = Ss[ss]) || void 0 === Cs ? void 0 : Cs.tabStep;
            ts && ts === Qs && (0, As.h)(ts), ss !== Gs ? (ys(!0), as(ss), Rs(0), Bs.current && (Bs.current.scrollTop = 0), es && gs(0)) : ys(!Us)
          }), [es, Gs, Us, Qs]),
          OC = (0, ks.useCallback)((ss => {
            var Cs;
            const ts = Array.from((null === (Cs = Bs.current) || void 0 === Cs ? void 0 : Cs.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Cs => {
              var ts;
              return null === (ts = Cs.textContent) || void 0 === ts ? void 0 : ts.includes(ss)
            }));
            ts && ts.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Bs]),
          zC = (0, ks.useCallback)((ss => {
            var Cs, ts;
            const ks = null !== (Cs = null === (ts = Fs.current) || void 0 === ts ? void 0 : ts.clientWidth) && void 0 !== Cs ? Cs : window.innerWidth,
              os = Math.max(120, ks - 200);
            return Math.min(Math.max(ss, 120), os)
          }), []),
          hC = (0, ks.useCallback)((() => {
            var ss;
            rs.current && (rs.current = !1, null === (ss = Fs.current) || void 0 === ss || ss.classList.remove("DocsSidebarResizing"))
          }), []),
          pC = (0, ks.useCallback)((ss => {
            var Cs;
            ss.preventDefault(), rs.current = !0, null === (Cs = Fs.current) || void 0 === Cs || Cs.classList.add("DocsSidebarResizing")
          }), []);
        (0, ks.useEffect)((() => {
          const ss = Fs.current,
            Cs = ss => {
              if (!rs.current || !Fs.current) return;
              const Cs = Fs.current.getBoundingClientRect().left;
              is(zC(ss.clientX - Cs))
            };
          return window.addEventListener("mousemove", Cs), window.addEventListener("mouseup", hC), () => {
            window.removeEventListener("mousemove", Cs), window.removeEventListener("mouseup", hC), null === ss || void 0 === ss || ss.classList.remove("DocsSidebarResizing")
          }
        }), [zC, hC]);
        const xC = (0, ks.useCallback)((ss => {
          if (ss) {
            const [Cs, ts] = ss.slice(1).split("-");
            ts && (Zs.current = {
              docId: Cs,
              subsection: ts
            }), Cs && PC(Cs)
          }
        }), [PC]);
        (0, ks.useEffect)((() => {
          const ss = Zs.current;
          ss && Gs === ss.docId && (setTimeout((() => {
            OC(ss.subsection)
          }), 0), Zs.current = null)
        })), (0, ks.useEffect)((() => {
          if (!Bs.current) return;
          Bs.current.querySelectorAll("a.DocsAnchor").forEach((ss => {
            ss.addEventListener("click", (Cs => {
              Cs.preventDefault(), xC(ss.dataset.id)
            }))
          }))
        }), [Gs, xC]);
        const DC = Object.values(Ss).find((ss => (null === ss || void 0 === ss ? void 0 : ss.pageStep) === Qs));
        return (0, qs.jsx)(Xs.i, {
          tutorial: "docsOverview",
          step: null !== (us = null === DC || void 0 === DC ? void 0 : DC.pageStep) && void 0 !== us ? us : "docsPanel",
          text: sC(null !== (ns = null === DC || void 0 === DC ? void 0 : DC.pageText) && void 0 !== ns ? ns : "codeEditor:tutorialDocsPanel"),
          enabled: Vs,
          placement: "left",
          onPrevious: DC ? void 0 : ls,
          children: (0, qs.jsxs)("div", {
            className: "DocsPanel",
            ref: Fs,
            children: [(0, qs.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, qs.jsx)("span", {
                className: "DocsPanelTitle",
                children: sC("general:docs")
              })
            }), (0, qs.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, qs.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Ws,
                  minWidth: Ws,
                  maxWidth: Ws
                },
                children: [(0, qs.jsx)(Es.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ss => {
                    cs(ss), Rs(0), gs(0)
                  }
                }, Is), (0, qs.jsx)("div", {
                  className: "DocsNavList",
                  children: es ? Ns.map((ss => (0, qs.jsxs)("div", {
                    className: Os()("DocsNavItem", "SearchResult", {
                      Active: ss.doc.id === (null === ms || void 0 === ms ? void 0 : ms.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      PC(ss.doc.id)
                    },
                    children: [(0, qs.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ss.doc.title, (0, qs.jsx)("span", {
                        className: "SearchResultCount",
                        children: ss.matchCount
                      })]
                    }), (0, qs.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Ts(ss.snippet, bs)
                    })]
                  }, ss.doc.id))) : os.d.map((ss => {
                    const Cs = (0, qs.jsxs)("div", {
                        className: Os()("DocsNavItem", {
                          Active: ss.id === (null === ms || void 0 === ms ? void 0 : ms.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          PC(ss.id)
                        },
                        children: [(0, qs.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ss.title
                        }), ss.subsections && ss.id === (null === ms || void 0 === ms ? void 0 : ms.id) && Us && (0, qs.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, qs.jsx)(Ms.c, {
                            name: "angle-down"
                          })
                        }), ss.subsections && (ss.id !== (null === ms || void 0 === ms ? void 0 : ms.id) || !Us) && (0, qs.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, qs.jsx)(Ms.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      ts = Ss[ss.id];
                    return (0, qs.jsxs)(ks.Fragment, {
                      children: [ts && (0, qs.jsx)(Xs.i, {
                        tutorial: "docsOverview",
                        step: ts.tabStep,
                        text: sC(ts.tabText),
                        enabled: Vs,
                        placement: "left",
                        waitForClick: !0,
                        children: Cs
                      }), !ts && Cs, Us && ss.subsections && ss.id === (null === ms || void 0 === ms ? void 0 : ms.id) && ss.subsections.map((ss => (0, qs.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          OC(ss)
                        },
                        children: ss
                      }, ss)))]
                    }, ss.id)
                  }))
                }), (0, qs.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, qs.jsx)(ws.g, {
                    tooltipInner: sC("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, qs.jsx)(zs.c, {
                      className: "DocsSidebarButton",
                      onClick: vs,
                      children: sC("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, qs.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: pC
              }), (0, qs.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [es && kC > 0 && (0, qs.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, qs.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Ks + 1, " / ", kC]
                  }), (0, qs.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      EC(-1)
                    },
                    children: "\u25b2"
                  }), (0, qs.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      EC(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, qs.jsx)("div", {
                  className: "DocsContent",
                  ref: Bs,
                  dangerouslySetInnerHTML: {
                    __html: tC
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
for (const ss in modules) Object.freeze(modules[ss]);