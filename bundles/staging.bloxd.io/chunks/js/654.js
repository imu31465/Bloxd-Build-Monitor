export const id = 654;
export const ids = [654];
export const modules = {
  56227: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => es
    });
    var fs = xs(66),
      Bs = xs(6547),
      Gs = xs(2030),
      Ys = xs(1311),
      Xs = xs.n(Ys),
      rs = xs(1774),
      Es = xs(1418),
      qs = xs(6514),
      Ns = xs(6530),
      Ks = xs(6539),
      ws = xs(1518);

    function Ls(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    qs.b.registerLanguage("javascript", Ns.b), qs.b.registerLanguage("typescript", Ks.d);

    function Vs(ss, ds) {
      const xs = Ls(ss).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ds}" title="${xs}" aria-label="${xs}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Fs(ss, ds) {
      const xs = [],
        fs = ss.toLowerCase(),
        Bs = ds.toLowerCase();
      let Gs = 0;
      for (; Gs < ss.length;) {
        const Ys = fs.indexOf(Bs, Gs);
        if (-1 === Ys) {
          xs.push(ss.slice(Gs));
          break
        }
        Ys > Gs && xs.push(ss.slice(Gs, Ys)), xs.push((0, ws.jsx)("mark", {
          className: "DocsHighlight",
          children: ss.slice(Ys, Ys + ds.length)
        }, Ys)), Gs = Ys + ds.length
      }
      return xs
    }
    var is = xs(1676),
      Os = xs(1646),
      ps = xs(40066),
      us = xs(40070);
    const gs = {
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
      es = (0, fs.memo)((function(ss) {
        var ds, xs, Ys, Ns, Ks, es, Rs;
        let {
          popOutDocs: Ss,
          hideDocs: bs,
          tutorialEnabled: Ws
        } = ss;
        const [cs, Hs] = (0, fs.useState)(Bs.b[0].id), vs = (0, fs.useRef)(null), Us = (0, fs.useRef)(null), [Ts, ys] = (0, fs.useState)(""), [Zs, Cs] = (0, fs.useState)(0), [As, zs] = (0, fs.useState)(null), [as, ls] = (0, fs.useState)(!1), [os, ms] = (0, fs.useState)(160), Is = (0, fs.useRef)(!1), Qs = (0, fs.useRef)(null), ks = (0, ps.k)("docsOverview"), [Ps, ns] = (0, fs.useState)(0), Ms = Object.values(gs).some((ss => (null === ss || void 0 === ss ? void 0 : ss.tabStep) === ks));
        (0, fs.useEffect)((() => {
          Ms && Ts.length > 0 && (ys(""), ns((ss => ss + 1)))
        }), [Ms, Ts]);
        const ts = Ts.length > 0,
          hs = (0, fs.useMemo)((() => function(ss) {
            if (!ss) return [];
            const ds = ss.toLowerCase(),
              xs = [];
            for (const fs of Bs.b) {
              const ss = fs.content.toLowerCase();
              let Bs = 0,
                Gs = -1,
                Ys = 0,
                Xs = ss.indexOf(ds, Ys);
              for (; - 1 !== Xs;) - 1 === Gs && (Gs = Xs), Bs++, Ys = Xs + ds.length, Xs = ss.indexOf(ds, Ys);
              if (0 === Bs) continue;
              const rs = Math.max(0, Gs - 40),
                Es = Math.min(fs.content.length, Gs + ds.length + 40),
                qs = (rs > 0 ? "..." : "") + fs.content.slice(rs, Es).replace(/\n/g, " ") + (Es < fs.content.length ? "..." : "");
              xs.push({
                doc: fs,
                matchCount: Bs,
                snippet: qs
              })
            }
            return xs.sort(((ss, ds) => ds.matchCount - ss.matchCount)), xs
          }(Ts)), [Ts]),
          Ds = ts ? null !== (ds = null !== (xs = null === (Ys = hs.find((ss => ss.doc.id === cs))) || void 0 === Ys ? void 0 : Ys.doc) && void 0 !== xs ? xs : null === (Ns = hs[0]) || void 0 === Ns ? void 0 : Ns.doc) && void 0 !== ds ? ds : null : null !== (Ks = Bs.b.find((ss => ss.id === cs))) && void 0 !== Ks ? Ks : Bs.b[0],
          {
            t: sj
          } = (0, Es.I)(),
          jj = sj("codeEditor:copySnippet"),
          dj = (0, fs.useMemo)((() => Ds ? function(ss, ds, xs, fs) {
            let Bs = ds;
            Bs = Bs.replace(/\r\n/g, "\n");
            const Gs = [];
            Bs = Bs.replace(/```(\w*)\n([\s\S]*?)```/g, ((ss, ds, fs) => {
              const Bs = Gs.length;
              let Ys = Ls(fs);
              try {
                Ys = qs.b.highlight(fs.trimEnd(), {
                  language: ds
                }).value
              } catch (Xs) {
                console.warn("Could not highlight documentation code block", Xs)
              }
              return Gs.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ds}"><code>${Ys}</code></pre>${Vs(xs,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Bs}\0`
            })), Bs = Bs.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ds, fs, Bs) => {
              const Ys = Gs.length,
                Xs = 2 === fs.length ? Bs.replace(/^ (.*) $/, "$1") : Bs;
              let rs = Ls(Xs);
              try {
                "apiReference" !== ss && "callbacks" !== ss || (rs = qs.b.highlight(Xs.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Es) {
                console.warn("Could not highlight documentation snippet", Es)
              }
              return Gs.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${rs}</code>${Vs(xs,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Ys}\0`
            })), Bs = Ls(Bs), Bs = Bs.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Bs = Bs.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Bs = Bs.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Bs = Bs.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Bs = Bs.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Bs = Bs.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ss, ds, xs) => xs.startsWith("#") ? `<a class="DocsAnchor" data-id="${xs}">${ds}</a>` : `<a href="${xs}" target="_blank" rel="noopener noreferrer">${ds}</a>`)), Bs = Bs.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ss, ds, xs, fs) => `<table class="DocsTable"><thead><tr>${ds.split("|").slice(1,-1).map((ss=>`<th>${ss.trim()}</th>`)).join("")}</tr></thead><tbody>${fs.trim().split("\n").map((ss=>`<tr>${ss.split("|").slice(1,-1).map((ss=>`<td>${ss.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Bs = Bs.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ss, ds) => function(ss, ds) {
              const xs = "*" === ds,
                fs = [];
              for (const Xs of ss.split("\n")) {
                const ss = Xs.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ss && fs.push({
                  indent: ss[1].replace(/\t/g, "  ").length,
                  content: ss[2]
                })
              }
              let Bs = "";
              const Gs = [],
                Ys = xs ? "ol" : "ul";
              for (const {
                  indent: Xs,
                  content: rs
                }
                of fs) {
                for (; Gs.length > 0 && Xs < Gs[Gs.length - 1];) Bs += `</${Ys}></li>`, Gs.pop();
                (0 === Gs.length || Xs > Gs[Gs.length - 1]) && (Gs.length > 0 && (Bs = Bs.replace(/<\/li>$/, "")), Bs += `<${Ys} class="DocsList">`, Gs.push(Xs)), Bs += `<li class="DocsListItem">${rs}</li>`
              }
              for (; Gs.length > 0;) Bs += `</${Ys}>`, Gs.pop(), Gs.length > 0 && (Bs += "</li>");
              return Bs
            }(ss, ds))), Bs = Bs.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Ys = 0; Ys < Gs.length; Ys++) Bs = Bs.replace(`\0PLACEHOLDER_${Ys}\0`, Gs[Ys]);
            if (fs) {
              const ss = Ls(fs).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ds = new RegExp(ss, "gi");
              Bs = Bs.replace(/([^<>]+)(?=<|$)/g, (ss => ss.replace(ds, (ss => `<mark class="DocsHighlight">${ss}</mark>`))))
            }
            return Bs
          }(Ds.id, Ds.content, jj, ts ? Ts : void 0) : ""), [Ds, jj, ts, Ts]);
        (0, fs.useEffect)((() => {
          const ss = Us.current;
          if (!ss) return;
          const ds = ss => {
            var ds, xs, fs, Bs, Gs;
            const Ys = null === (ds = (xs = ss.target).closest) || void 0 === ds ? void 0 : ds.call(xs, ".DocsCopyButton");
            if (!Ys) return;
            ss.preventDefault(), ss.stopPropagation();
            const Xs = null !== (fs = null === (Bs = Ys.parentElement) || void 0 === Bs || null === (Gs = Bs.querySelector("code")) || void 0 === Gs ? void 0 : Gs.textContent) && void 0 !== fs ? fs : "";
            navigator.clipboard.writeText(Xs.trimEnd()).then((() => {
              Ys.classList.add("Copied"), setTimeout((() => {
                Ys.classList.remove("Copied")
              }), 1500)
            })).catch((ss => {
              console.warn("Could not copy documentation code", ss)
            }))
          };
          return ss.addEventListener("click", ds, !0), () => {
            ss.removeEventListener("click", ds, !0)
          }
        }), []);
        const [xj, fj] = (0, fs.useState)(0);
        (0, fs.useEffect)((() => {
          if (!ts || !Us.current) return void fj(0);
          const ss = Us.current.querySelectorAll(".DocsHighlight").length;
          fj(ss)
        }), [ts, dj]), (0, fs.useEffect)((() => {
          if (null === As || !Us.current) return;
          zs(null);
          const ss = Us.current.querySelectorAll(".DocsHighlight");
          if (0 === ss.length) return;
          const ds = Math.min(As, ss.length - 1);
          Cs(ds), ss.forEach((ss => {
            ss.classList.remove("DocsHighlightActive")
          })), ss[ds].classList.add("DocsHighlightActive"), ss[ds].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [As, dj]);
        const Jj = (0, fs.useCallback)((ss => {
            if (!Us.current) return;
            const ds = Us.current.querySelectorAll(".DocsHighlight");
            if (0 === ds.length) return;
            const xs = (Zs + ss + ds.length) % ds.length;
            Cs(xs), zs(xs)
          }), [Zs]),
          Bj = (0, fs.useCallback)((ss => {
            var ds;
            const xs = null === (ds = gs[ss]) || void 0 === ds ? void 0 : ds.tabStep;
            xs && xs === ks && (0, us.c)(xs), ss !== cs ? (ls(!0), Hs(ss), Cs(0), Us.current && (Us.current.scrollTop = 0), ts && zs(0)) : ls(!as)
          }), [ts, cs, as, ks]),
          Gj = (0, fs.useCallback)((ss => {
            var ds;
            const xs = Array.from((null === (ds = Us.current) || void 0 === ds ? void 0 : ds.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ds => {
              var xs;
              return null === (xs = ds.textContent) || void 0 === xs ? void 0 : xs.includes(ss)
            }));
            xs && xs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Us]),
          Yj = (0, fs.useCallback)((ss => {
            var ds, xs;
            const fs = null !== (ds = null === (xs = vs.current) || void 0 === xs ? void 0 : xs.clientWidth) && void 0 !== ds ? ds : window.innerWidth,
              Bs = Math.max(120, fs - 200);
            return Math.min(Math.max(ss, 120), Bs)
          }), []),
          Xj = (0, fs.useCallback)((() => {
            var ss;
            Is.current && (Is.current = !1, null === (ss = vs.current) || void 0 === ss || ss.classList.remove("DocsSidebarResizing"))
          }), []),
          rj = (0, fs.useCallback)((ss => {
            var ds;
            ss.preventDefault(), Is.current = !0, null === (ds = vs.current) || void 0 === ds || ds.classList.add("DocsSidebarResizing")
          }), []);
        (0, fs.useEffect)((() => {
          const ss = vs.current,
            ds = ss => {
              if (!Is.current || !vs.current) return;
              const ds = vs.current.getBoundingClientRect().left;
              ms(Yj(ss.clientX - ds))
            };
          return window.addEventListener("mousemove", ds), window.addEventListener("mouseup", Xj), () => {
            window.removeEventListener("mousemove", ds), window.removeEventListener("mouseup", Xj), null === ss || void 0 === ss || ss.classList.remove("DocsSidebarResizing")
          }
        }), [Yj, Xj]);
        const Ej = (0, fs.useCallback)((ss => {
          if (ss) {
            const [ds, xs] = ss.slice(1).split("-");
            xs && (Qs.current = {
              docId: ds,
              subsection: xs
            }), ds && Bj(ds)
          }
        }), [Bj]);
        (0, fs.useEffect)((() => {
          const ss = Qs.current;
          ss && cs === ss.docId && (setTimeout((() => {
            Gj(ss.subsection)
          }), 0), Qs.current = null)
        })), (0, fs.useEffect)((() => {
          if (!Us.current) return;
          Us.current.querySelectorAll("a.DocsAnchor").forEach((ss => {
            ss.addEventListener("click", (ds => {
              ds.preventDefault(), Ej(ss.dataset.id)
            }))
          }))
        }), [cs, Ej]);
        const qj = Object.values(gs).find((ss => (null === ss || void 0 === ss ? void 0 : ss.pageStep) === ks));
        return (0, ws.jsx)(ps.h, {
          tutorial: "docsOverview",
          step: null !== (es = null === qj || void 0 === qj ? void 0 : qj.pageStep) && void 0 !== es ? es : "docsPanel",
          text: sj(null !== (Rs = null === qj || void 0 === qj ? void 0 : qj.pageText) && void 0 !== Rs ? Rs : "codeEditor:tutorialDocsPanel"),
          enabled: Ws,
          placement: "left",
          onPrevious: qj ? void 0 : bs,
          children: (0, ws.jsxs)("div", {
            className: "DocsPanel",
            ref: vs,
            children: [(0, ws.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, ws.jsx)("span", {
                className: "DocsPanelTitle",
                children: sj("general:docs")
              })
            }), (0, ws.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, ws.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: os,
                  minWidth: os,
                  maxWidth: os
                },
                children: [(0, ws.jsx)(Gs.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ss => {
                    ys(ss), Cs(0), zs(0)
                  }
                }, Ps), (0, ws.jsx)("div", {
                  className: "DocsNavList",
                  children: ts ? hs.map((ss => (0, ws.jsxs)("div", {
                    className: Xs()("DocsNavItem", "SearchResult", {
                      Active: ss.doc.id === (null === Ds || void 0 === Ds ? void 0 : Ds.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Bj(ss.doc.id)
                    },
                    children: [(0, ws.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ss.doc.title, (0, ws.jsx)("span", {
                        className: "SearchResultCount",
                        children: ss.matchCount
                      })]
                    }), (0, ws.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Fs(ss.snippet, Ts)
                    })]
                  }, ss.doc.id))) : Bs.b.map((ss => {
                    const ds = (0, ws.jsxs)("div", {
                        className: Xs()("DocsNavItem", {
                          Active: ss.id === (null === Ds || void 0 === Ds ? void 0 : Ds.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Bj(ss.id)
                        },
                        children: [(0, ws.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ss.title
                        }), ss.subsections && ss.id === (null === Ds || void 0 === Ds ? void 0 : Ds.id) && as && (0, ws.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ws.jsx)(is.e, {
                            name: "angle-down"
                          })
                        }), ss.subsections && (ss.id !== (null === Ds || void 0 === Ds ? void 0 : Ds.id) || !as) && (0, ws.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, ws.jsx)(is.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      xs = gs[ss.id];
                    return (0, ws.jsxs)(fs.Fragment, {
                      children: [xs && (0, ws.jsx)(ps.h, {
                        tutorial: "docsOverview",
                        step: xs.tabStep,
                        text: sj(xs.tabText),
                        enabled: Ws,
                        placement: "left",
                        waitForClick: !0,
                        children: ds
                      }), !xs && ds, as && ss.subsections && ss.id === (null === Ds || void 0 === Ds ? void 0 : Ds.id) && ss.subsections.map((ss => (0, ws.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Gj(ss)
                        },
                        children: ss
                      }, ss)))]
                    }, ss.id)
                  }))
                }), (0, ws.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, ws.jsx)(Os.e, {
                    tooltipInner: sj("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, ws.jsx)(rs.e, {
                      className: "DocsSidebarButton",
                      onClick: Ss,
                      children: sj("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, ws.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: rj
              }), (0, ws.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ts && xj > 0 && (0, ws.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, ws.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Zs + 1, " / ", xj]
                  }), (0, ws.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Jj(-1)
                    },
                    children: "\u25b2"
                  }), (0, ws.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Jj(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, ws.jsx)("div", {
                  className: "DocsContent",
                  ref: Us,
                  dangerouslySetInnerHTML: {
                    __html: dj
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