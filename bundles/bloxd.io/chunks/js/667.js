export const id = 667;
export const ids = [667];
export const modules = {
  57200: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => rs
    });
    var us = Gs(67),
      ns = Gs(7005),
      cs = Gs(2034),
      Es = Gs(1294),
      Ks = Gs.n(Es),
      bs = Gs(1733),
      os = Gs(1389),
      Zs = Gs(6991),
      Us = Gs(7e3),
      Ps = Gs(7002),
      xs = Gs(1481);

    function qs(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Zs.d.registerLanguage("javascript", Us.e), Zs.d.registerLanguage("typescript", Ps.d);

    function ks(ss, ws) {
      const Gs = qs(ss).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ws}" title="${Gs}" aria-label="${Gs}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Qs(ss, ws) {
      const Gs = [],
        us = ss.toLowerCase(),
        ns = ws.toLowerCase();
      let cs = 0;
      for (; cs < ss.length;) {
        const Es = us.indexOf(ns, cs);
        if (-1 === Es) {
          Gs.push(ss.slice(cs));
          break
        }
        Es > cs && Gs.push(ss.slice(cs, Es)), Gs.push((0, xs.jsx)("mark", {
          className: "DocsHighlight",
          children: ss.slice(Es, Es + ws.length)
        }, Es)), cs = Es + ws.length
      }
      return Gs
    }
    var Ms = Gs(1656),
      ls = Gs(1629),
      Cs = Gs(40883),
      ms = Gs(40890);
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
      rs = (0, us.memo)((function(ss) {
        var ws, Gs, Es, Us, Ps, rs, Ds;
        let {
          popOutDocs: ys,
          hideDocs: Fs,
          tutorialEnabled: zs
        } = ss;
        const [Os, Is] = (0, us.useState)(ns.d[0].id), es = (0, us.useRef)(null), Bs = (0, us.useRef)(null), [Hs, Ts] = (0, us.useState)(""), [hs, Ss] = (0, us.useState)(0), [ts, Rs] = (0, us.useState)(null), [Ws, Vs] = (0, us.useState)(!1), [Ls, ps] = (0, us.useState)(160), vs = (0, us.useRef)(!1), Ys = (0, us.useRef)(null), as = (0, Cs.j)("docsOverview"), [fs, Ns] = (0, us.useState)(0), Xs = Object.values(gs).some((ss => (null === ss || void 0 === ss ? void 0 : ss.tabStep) === as));
        (0, us.useEffect)((() => {
          Xs && Hs.length > 0 && (Ts(""), Ns((ss => ss + 1)))
        }), [Xs, Hs]);
        const As = Hs.length > 0,
          ds = (0, us.useMemo)((() => function(ss) {
            if (!ss) return [];
            const ws = ss.toLowerCase(),
              Gs = [];
            for (const us of ns.d) {
              const ss = us.content.toLowerCase();
              let ns = 0,
                cs = -1,
                Es = 0,
                Ks = ss.indexOf(ws, Es);
              for (; - 1 !== Ks;) - 1 === cs && (cs = Ks), ns++, Es = Ks + ws.length, Ks = ss.indexOf(ws, Es);
              if (0 === ns) continue;
              const bs = Math.max(0, cs - 40),
                os = Math.min(us.content.length, cs + ws.length + 40),
                Zs = (bs > 0 ? "..." : "") + us.content.slice(bs, os).replace(/\n/g, " ") + (os < us.content.length ? "..." : "");
              Gs.push({
                doc: us,
                matchCount: ns,
                snippet: Zs
              })
            }
            return Gs.sort(((ss, ws) => ws.matchCount - ss.matchCount)), Gs
          }(Hs)), [Hs]),
          is = As ? null !== (ws = null !== (Gs = null === (Es = ds.find((ss => ss.doc.id === Os))) || void 0 === Es ? void 0 : Es.doc) && void 0 !== Gs ? Gs : null === (Us = ds[0]) || void 0 === Us ? void 0 : Us.doc) && void 0 !== ws ? ws : null : null !== (Ps = ns.d.find((ss => ss.id === Os))) && void 0 !== Ps ? Ps : ns.d[0],
          {
            t: sw
          } = (0, os.B)(),
          ww = sw("codeEditor:copySnippet"),
          Gw = (0, us.useMemo)((() => is ? function(ss, ws, Gs, us) {
            let ns = ws;
            ns = ns.replace(/\r\n/g, "\n");
            const cs = [];
            ns = ns.replace(/```(\w*)\n([\s\S]*?)```/g, ((ss, ws, us) => {
              const ns = cs.length;
              let Es = qs(us);
              try {
                Es = Zs.d.highlight(us.trimEnd(), {
                  language: ws
                }).value
              } catch (Ks) {
                console.warn("Could not highlight documentation code block", Ks)
              }
              return cs.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ws}"><code>${Es}</code></pre>${ks(Gs,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${ns}\0`
            })), ns = ns.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ws, us, ns) => {
              const Es = cs.length,
                Ks = 2 === us.length ? ns.replace(/^ (.*) $/, "$1") : ns;
              let bs = qs(Ks);
              try {
                "apiReference" !== ss && "callbacks" !== ss || (bs = Zs.d.highlight(Ks.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (os) {
                console.warn("Could not highlight documentation snippet", os)
              }
              return cs.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${bs}</code>${ks(Gs,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Es}\0`
            })), ns = qs(ns), ns = ns.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), ns = ns.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), ns = ns.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), ns = ns.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), ns = ns.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), ns = ns.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ss, ws, Gs) => Gs.startsWith("#") ? `<a class="DocsAnchor" data-id="${Gs}">${ws}</a>` : `<a href="${Gs}" target="_blank" rel="noopener noreferrer">${ws}</a>`)), ns = ns.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ss, ws, Gs, us) => `<table class="DocsTable"><thead><tr>${ws.split("|").slice(1,-1).map((ss=>`<th>${ss.trim()}</th>`)).join("")}</tr></thead><tbody>${us.trim().split("\n").map((ss=>`<tr>${ss.split("|").slice(1,-1).map((ss=>`<td>${ss.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), ns = ns.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ss, ws) => function(ss, ws) {
              const Gs = "*" === ws,
                us = [];
              for (const Ks of ss.split("\n")) {
                const ss = Ks.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ss && us.push({
                  indent: ss[1].replace(/\t/g, "  ").length,
                  content: ss[2]
                })
              }
              let ns = "";
              const cs = [],
                Es = Gs ? "ol" : "ul";
              for (const {
                  indent: Ks,
                  content: bs
                }
                of us) {
                for (; cs.length > 0 && Ks < cs[cs.length - 1];) ns += `</${Es}></li>`, cs.pop();
                (0 === cs.length || Ks > cs[cs.length - 1]) && (cs.length > 0 && (ns = ns.replace(/<\/li>$/, "")), ns += `<${Es} class="DocsList">`, cs.push(Ks)), ns += `<li class="DocsListItem">${bs}</li>`
              }
              for (; cs.length > 0;) ns += `</${Es}>`, cs.pop(), cs.length > 0 && (ns += "</li>");
              return ns
            }(ss, ws))), ns = ns.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Es = 0; Es < cs.length; Es++) ns = ns.replace(`\0PLACEHOLDER_${Es}\0`, cs[Es]);
            if (us) {
              const ss = qs(us).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ws = new RegExp(ss, "gi");
              ns = ns.replace(/([^<>]+)(?=<|$)/g, (ss => ss.replace(ws, (ss => `<mark class="DocsHighlight">${ss}</mark>`))))
            }
            return ns
          }(is.id, is.content, ww, As ? Hs : void 0) : ""), [is, ww, As, Hs]);
        (0, us.useEffect)((() => {
          const ss = Bs.current;
          if (!ss) return;
          const ws = ss => {
            var ws, Gs, us, ns, cs;
            const Es = null === (ws = (Gs = ss.target).closest) || void 0 === ws ? void 0 : ws.call(Gs, ".DocsCopyButton");
            if (!Es) return;
            ss.preventDefault(), ss.stopPropagation();
            const Ks = null !== (us = null === (ns = Es.parentElement) || void 0 === ns || null === (cs = ns.querySelector("code")) || void 0 === cs ? void 0 : cs.textContent) && void 0 !== us ? us : "";
            navigator.clipboard.writeText(Ks.trimEnd()).then((() => {
              Es.classList.add("Copied"), setTimeout((() => {
                Es.classList.remove("Copied")
              }), 1500)
            })).catch((ss => {
              console.warn("Could not copy documentation code", ss)
            }))
          };
          return ss.addEventListener("click", ws, !0), () => {
            ss.removeEventListener("click", ws, !0)
          }
        }), []);
        const [uw, nw] = (0, us.useState)(0);
        (0, us.useEffect)((() => {
          if (!As || !Bs.current) return void nw(0);
          const ss = Bs.current.querySelectorAll(".DocsHighlight").length;
          nw(ss)
        }), [As, Gw]), (0, us.useEffect)((() => {
          if (null === ts || !Bs.current) return;
          Rs(null);
          const ss = Bs.current.querySelectorAll(".DocsHighlight");
          if (0 === ss.length) return;
          const ws = Math.min(ts, ss.length - 1);
          Ss(ws), ss.forEach((ss => {
            ss.classList.remove("DocsHighlightActive")
          })), ss[ws].classList.add("DocsHighlightActive"), ss[ws].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [ts, Gw]);
        const Ew = (0, us.useCallback)((ss => {
            if (!Bs.current) return;
            const ws = Bs.current.querySelectorAll(".DocsHighlight");
            if (0 === ws.length) return;
            const Gs = (hs + ss + ws.length) % ws.length;
            Ss(Gs), Rs(Gs)
          }), [hs]),
          Jw = (0, us.useCallback)((ss => {
            var ws;
            const Gs = null === (ws = gs[ss]) || void 0 === ws ? void 0 : ws.tabStep;
            Gs && Gs === as && (0, ms.f)(Gs), ss !== Os ? (Vs(!0), Is(ss), Ss(0), Bs.current && (Bs.current.scrollTop = 0), As && Rs(0)) : Vs(!Ws)
          }), [As, Os, Ws, as]),
          Kw = (0, us.useCallback)((ss => {
            var ws;
            const Gs = Array.from((null === (ws = Bs.current) || void 0 === ws ? void 0 : ws.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ws => {
              var Gs;
              return null === (Gs = ws.textContent) || void 0 === Gs ? void 0 : Gs.includes(ss)
            }));
            Gs && Gs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Bs]),
          jw = (0, us.useCallback)((ss => {
            var ws, Gs;
            const us = null !== (ws = null === (Gs = es.current) || void 0 === Gs ? void 0 : Gs.clientWidth) && void 0 !== ws ? ws : window.innerWidth,
              ns = Math.max(120, us - 200);
            return Math.min(Math.max(ss, 120), ns)
          }), []),
          bw = (0, us.useCallback)((() => {
            var ss;
            vs.current && (vs.current = !1, null === (ss = es.current) || void 0 === ss || ss.classList.remove("DocsSidebarResizing"))
          }), []),
          ow = (0, us.useCallback)((ss => {
            var ws;
            ss.preventDefault(), vs.current = !0, null === (ws = es.current) || void 0 === ws || ws.classList.add("DocsSidebarResizing")
          }), []);
        (0, us.useEffect)((() => {
          const ss = es.current,
            ws = ss => {
              if (!vs.current || !es.current) return;
              const ws = es.current.getBoundingClientRect().left;
              ps(jw(ss.clientX - ws))
            };
          return window.addEventListener("mousemove", ws), window.addEventListener("mouseup", bw), () => {
            window.removeEventListener("mousemove", ws), window.removeEventListener("mouseup", bw), null === ss || void 0 === ss || ss.classList.remove("DocsSidebarResizing")
          }
        }), [jw, bw]);
        const Zw = (0, us.useCallback)((ss => {
          if (ss) {
            const [ws, Gs] = ss.slice(1).split("-");
            Gs && (Ys.current = {
              docId: ws,
              subsection: Gs
            }), ws && Jw(ws)
          }
        }), [Jw]);
        (0, us.useEffect)((() => {
          const ss = Ys.current;
          ss && Os === ss.docId && (setTimeout((() => {
            Kw(ss.subsection)
          }), 0), Ys.current = null)
        })), (0, us.useEffect)((() => {
          if (!Bs.current) return;
          Bs.current.querySelectorAll("a.DocsAnchor").forEach((ss => {
            ss.addEventListener("click", (ws => {
              ws.preventDefault(), Zw(ss.dataset.id)
            }))
          }))
        }), [Os, Zw]);
        const Uw = Object.values(gs).find((ss => (null === ss || void 0 === ss ? void 0 : ss.pageStep) === as));
        return (0, xs.jsx)(Cs.h, {
          tutorial: "docsOverview",
          step: null !== (rs = null === Uw || void 0 === Uw ? void 0 : Uw.pageStep) && void 0 !== rs ? rs : "docsPanel",
          text: sw(null !== (Ds = null === Uw || void 0 === Uw ? void 0 : Uw.pageText) && void 0 !== Ds ? Ds : "codeEditor:tutorialDocsPanel"),
          enabled: zs,
          placement: "left",
          onPrevious: Uw ? void 0 : Fs,
          children: (0, xs.jsxs)("div", {
            className: "DocsPanel",
            ref: es,
            children: [(0, xs.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, xs.jsx)("span", {
                className: "DocsPanelTitle",
                children: sw("general:docs")
              })
            }), (0, xs.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, xs.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Ls,
                  minWidth: Ls,
                  maxWidth: Ls
                },
                children: [(0, xs.jsx)(cs.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ss => {
                    Ts(ss), Ss(0), Rs(0)
                  }
                }, fs), (0, xs.jsx)("div", {
                  className: "DocsNavList",
                  children: As ? ds.map((ss => (0, xs.jsxs)("div", {
                    className: Ks()("DocsNavItem", "SearchResult", {
                      Active: ss.doc.id === (null === is || void 0 === is ? void 0 : is.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Jw(ss.doc.id)
                    },
                    children: [(0, xs.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ss.doc.title, (0, xs.jsx)("span", {
                        className: "SearchResultCount",
                        children: ss.matchCount
                      })]
                    }), (0, xs.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Qs(ss.snippet, Hs)
                    })]
                  }, ss.doc.id))) : ns.d.map((ss => {
                    const ws = (0, xs.jsxs)("div", {
                        className: Ks()("DocsNavItem", {
                          Active: ss.id === (null === is || void 0 === is ? void 0 : is.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Jw(ss.id)
                        },
                        children: [(0, xs.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ss.title
                        }), ss.subsections && ss.id === (null === is || void 0 === is ? void 0 : is.id) && Ws && (0, xs.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, xs.jsx)(Ms.e, {
                            name: "angle-down"
                          })
                        }), ss.subsections && (ss.id !== (null === is || void 0 === is ? void 0 : is.id) || !Ws) && (0, xs.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, xs.jsx)(Ms.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Gs = gs[ss.id];
                    return (0, xs.jsxs)(us.Fragment, {
                      children: [Gs && (0, xs.jsx)(Cs.h, {
                        tutorial: "docsOverview",
                        step: Gs.tabStep,
                        text: sw(Gs.tabText),
                        enabled: zs,
                        placement: "left",
                        waitForClick: !0,
                        children: ws
                      }), !Gs && ws, Ws && ss.subsections && ss.id === (null === is || void 0 === is ? void 0 : is.id) && ss.subsections.map((ss => (0, xs.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Kw(ss)
                        },
                        children: ss
                      }, ss)))]
                    }, ss.id)
                  }))
                }), (0, xs.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, xs.jsx)(ls.e, {
                    tooltipInner: sw("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, xs.jsx)(bs.h, {
                      className: "DocsSidebarButton",
                      onClick: ys,
                      children: sw("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, xs.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: ow
              }), (0, xs.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [As && uw > 0 && (0, xs.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, xs.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [hs + 1, " / ", uw]
                  }), (0, xs.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ew(-1)
                    },
                    children: "\u25b2"
                  }), (0, xs.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Ew(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, xs.jsx)("div", {
                  className: "DocsContent",
                  ref: Bs,
                  dangerouslySetInnerHTML: {
                    __html: Gw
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