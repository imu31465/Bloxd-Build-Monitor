export const id = 653;
export const ids = [653];
export const modules = {
  56234: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Qs
    });
    var Ps = qs(60),
      as = qs(6448),
      Ys = qs(2052),
      bs = qs(1345),
      gs = qs.n(bs),
      vs = qs(1785),
      Fs = qs(1467),
      zs = qs(6434),
      Xs = qs(6441),
      ds = qs(6444),
      os = qs(1552);

    function Bs(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    zs.d.registerLanguage("javascript", Xs.b), zs.d.registerLanguage("typescript", ds.e);

    function Os(ss, Ms) {
      const qs = Bs(ss).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Ms}" title="${qs}" aria-label="${qs}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function is(ss, Ms) {
      const qs = [],
        Ps = ss.toLowerCase(),
        as = Ms.toLowerCase();
      let Ys = 0;
      for (; Ys < ss.length;) {
        const bs = Ps.indexOf(as, Ys);
        if (-1 === bs) {
          qs.push(ss.slice(Ys));
          break
        }
        bs > Ys && qs.push(ss.slice(Ys, bs)), qs.push((0, os.jsx)("mark", {
          className: "DocsHighlight",
          children: ss.slice(bs, bs + Ms.length)
        }, bs)), Ys = bs + Ms.length
      }
      return qs
    }
    var Ds = qs(1713),
      ts = qs(1679),
      Gs = qs(39869),
      Zs = qs(39876);
    const Us = {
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
      Qs = (0, Ps.memo)((function(ss) {
        var Ms, qs, bs, Xs, ds, Qs, Ws;
        let {
          popOutDocs: Es,
          hideDocs: cs,
          tutorialEnabled: Ss
        } = ss;
        const [ps, Hs] = (0, Ps.useState)(as.e[0].id), Ks = (0, Ps.useRef)(null), ns = (0, Ps.useRef)(null), [Is, ks] = (0, Ps.useState)(""), [xs, Ls] = (0, Ps.useState)(0), [Ts, ls] = (0, Ps.useState)(null), [As, fs] = (0, Ps.useState)(!1), [Rs, ys] = (0, Ps.useState)(160), Cs = (0, Ps.useRef)(!1), es = (0, Ps.useRef)(null), hs = (0, Gs.j)("docsOverview"), [Ns, us] = (0, Ps.useState)(0), Vs = Object.values(Us).some((ss => (null === ss || void 0 === ss ? void 0 : ss.tabStep) === hs));
        (0, Ps.useEffect)((() => {
          Vs && Is.length > 0 && (ks(""), us((ss => ss + 1)))
        }), [Vs, Is]);
        const ws = Is.length > 0,
          rs = (0, Ps.useMemo)((() => function(ss) {
            if (!ss) return [];
            const Ms = ss.toLowerCase(),
              qs = [];
            for (const Ps of as.e) {
              const ss = Ps.content.toLowerCase();
              let as = 0,
                Ys = -1,
                bs = 0,
                gs = ss.indexOf(Ms, bs);
              for (; - 1 !== gs;) - 1 === Ys && (Ys = gs), as++, bs = gs + Ms.length, gs = ss.indexOf(Ms, bs);
              if (0 === as) continue;
              const vs = Math.max(0, Ys - 40),
                Fs = Math.min(Ps.content.length, Ys + Ms.length + 40),
                zs = (vs > 0 ? "..." : "") + Ps.content.slice(vs, Fs).replace(/\n/g, " ") + (Fs < Ps.content.length ? "..." : "");
              qs.push({
                doc: Ps,
                matchCount: as,
                snippet: zs
              })
            }
            return qs.sort(((ss, Ms) => Ms.matchCount - ss.matchCount)), qs
          }(Is)), [Is]),
          ms = ws ? null !== (Ms = null !== (qs = null === (bs = rs.find((ss => ss.doc.id === ps))) || void 0 === bs ? void 0 : bs.doc) && void 0 !== qs ? qs : null === (Xs = rs[0]) || void 0 === Xs ? void 0 : Xs.doc) && void 0 !== Ms ? Ms : null : null !== (ds = as.e.find((ss => ss.id === ps))) && void 0 !== ds ? ds : as.e[0],
          {
            t: sM
          } = (0, Fs.H)(),
          MM = sM("codeEditor:copySnippet"),
          qM = (0, Ps.useMemo)((() => ms ? function(ss, Ms, qs, Ps) {
            let as = Ms;
            as = as.replace(/\r\n/g, "\n");
            const Ys = [];
            as = as.replace(/```(\w*)\n([\s\S]*?)```/g, ((ss, Ms, Ps) => {
              const as = Ys.length;
              let bs = Bs(Ps);
              try {
                bs = zs.d.highlight(Ps.trimEnd(), {
                  language: Ms
                }).value
              } catch (gs) {
                console.warn("Could not highlight documentation code block", gs)
              }
              return Ys.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Ms}"><code>${bs}</code></pre>${Os(qs,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${as}\0`
            })), as = as.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Ms, Ps, as) => {
              const bs = Ys.length,
                gs = 2 === Ps.length ? as.replace(/^ (.*) $/, "$1") : as;
              let vs = Bs(gs);
              try {
                "apiReference" !== ss && "callbacks" !== ss || (vs = zs.d.highlight(gs.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Fs) {
                console.warn("Could not highlight documentation snippet", Fs)
              }
              return Ys.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${vs}</code>${Os(qs,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${bs}\0`
            })), as = Bs(as), as = as.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), as = as.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), as = as.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), as = as.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), as = as.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), as = as.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ss, Ms, qs) => qs.startsWith("#") ? `<a class="DocsAnchor" data-id="${qs}">${Ms}</a>` : `<a href="${qs}" target="_blank" rel="noopener noreferrer">${Ms}</a>`)), as = as.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ss, Ms, qs, Ps) => `<table class="DocsTable"><thead><tr>${Ms.split("|").slice(1,-1).map((ss=>`<th>${ss.trim()}</th>`)).join("")}</tr></thead><tbody>${Ps.trim().split("\n").map((ss=>`<tr>${ss.split("|").slice(1,-1).map((ss=>`<td>${ss.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), as = as.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ss, Ms) => function(ss, Ms) {
              const qs = "*" === Ms,
                Ps = [];
              for (const gs of ss.split("\n")) {
                const ss = gs.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ss && Ps.push({
                  indent: ss[1].replace(/\t/g, "  ").length,
                  content: ss[2]
                })
              }
              let as = "";
              const Ys = [],
                bs = qs ? "ol" : "ul";
              for (const {
                  indent: gs,
                  content: vs
                }
                of Ps) {
                for (; Ys.length > 0 && gs < Ys[Ys.length - 1];) as += `</${bs}></li>`, Ys.pop();
                (0 === Ys.length || gs > Ys[Ys.length - 1]) && (Ys.length > 0 && (as = as.replace(/<\/li>$/, "")), as += `<${bs} class="DocsList">`, Ys.push(gs)), as += `<li class="DocsListItem">${vs}</li>`
              }
              for (; Ys.length > 0;) as += `</${bs}>`, Ys.pop(), Ys.length > 0 && (as += "</li>");
              return as
            }(ss, Ms))), as = as.replace(/\n{2,}/g, "\n<br/>\n");
            for (let bs = 0; bs < Ys.length; bs++) as = as.replace(`\0PLACEHOLDER_${bs}\0`, Ys[bs]);
            if (Ps) {
              const ss = Bs(Ps).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Ms = new RegExp(ss, "gi");
              as = as.replace(/([^<>]+)(?=<|$)/g, (ss => ss.replace(Ms, (ss => `<mark class="DocsHighlight">${ss}</mark>`))))
            }
            return as
          }(ms.id, ms.content, MM, ws ? Is : void 0) : ""), [ms, MM, ws, Is]);
        (0, Ps.useEffect)((() => {
          const ss = ns.current;
          if (!ss) return;
          const Ms = ss => {
            var Ms, qs, Ps, as, Ys;
            const bs = null === (Ms = (qs = ss.target).closest) || void 0 === Ms ? void 0 : Ms.call(qs, ".DocsCopyButton");
            if (!bs) return;
            ss.preventDefault(), ss.stopPropagation();
            const gs = null !== (Ps = null === (as = bs.parentElement) || void 0 === as || null === (Ys = as.querySelector("code")) || void 0 === Ys ? void 0 : Ys.textContent) && void 0 !== Ps ? Ps : "";
            navigator.clipboard.writeText(gs.trimEnd()).then((() => {
              bs.classList.add("Copied"), setTimeout((() => {
                bs.classList.remove("Copied")
              }), 1500)
            })).catch((ss => {
              console.warn("Could not copy documentation code", ss)
            }))
          };
          return ss.addEventListener("click", Ms, !0), () => {
            ss.removeEventListener("click", Ms, !0)
          }
        }), []);
        const [PM, aM] = (0, Ps.useState)(0);
        (0, Ps.useEffect)((() => {
          if (!ws || !ns.current) return void aM(0);
          const ss = ns.current.querySelectorAll(".DocsHighlight").length;
          aM(ss)
        }), [ws, qM]), (0, Ps.useEffect)((() => {
          if (null === Ts || !ns.current) return;
          ls(null);
          const ss = ns.current.querySelectorAll(".DocsHighlight");
          if (0 === ss.length) return;
          const Ms = Math.min(Ts, ss.length - 1);
          Ls(Ms), ss.forEach((ss => {
            ss.classList.remove("DocsHighlightActive")
          })), ss[Ms].classList.add("DocsHighlightActive"), ss[Ms].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ts, qM]);
        const YM = (0, Ps.useCallback)((ss => {
            if (!ns.current) return;
            const Ms = ns.current.querySelectorAll(".DocsHighlight");
            if (0 === Ms.length) return;
            const qs = (xs + ss + Ms.length) % Ms.length;
            Ls(qs), ls(qs)
          }), [xs]),
          bM = (0, Ps.useCallback)((ss => {
            var Ms;
            const qs = null === (Ms = Us[ss]) || void 0 === Ms ? void 0 : Ms.tabStep;
            qs && qs === hs && (0, Zs.d)(qs), ss !== ps ? (fs(!0), Hs(ss), Ls(0), ns.current && (ns.current.scrollTop = 0), ws && ls(0)) : fs(!As)
          }), [ws, ps, As, hs]),
          gM = (0, Ps.useCallback)((ss => {
            var Ms;
            const qs = Array.from((null === (Ms = ns.current) || void 0 === Ms ? void 0 : Ms.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Ms => {
              var qs;
              return null === (qs = Ms.textContent) || void 0 === qs ? void 0 : qs.includes(ss)
            }));
            qs && qs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [ns]),
          vM = (0, Ps.useCallback)((ss => {
            var Ms, qs;
            const Ps = null !== (Ms = null === (qs = Ks.current) || void 0 === qs ? void 0 : qs.clientWidth) && void 0 !== Ms ? Ms : window.innerWidth,
              as = Math.max(120, Ps - 200);
            return Math.min(Math.max(ss, 120), as)
          }), []),
          FM = (0, Ps.useCallback)((() => {
            var ss;
            Cs.current && (Cs.current = !1, null === (ss = Ks.current) || void 0 === ss || ss.classList.remove("DocsSidebarResizing"))
          }), []),
          zM = (0, Ps.useCallback)((ss => {
            var Ms;
            ss.preventDefault(), Cs.current = !0, null === (Ms = Ks.current) || void 0 === Ms || Ms.classList.add("DocsSidebarResizing")
          }), []);
        (0, Ps.useEffect)((() => {
          const ss = Ks.current,
            Ms = ss => {
              if (!Cs.current || !Ks.current) return;
              const Ms = Ks.current.getBoundingClientRect().left;
              ys(vM(ss.clientX - Ms))
            };
          return window.addEventListener("mousemove", Ms), window.addEventListener("mouseup", FM), () => {
            window.removeEventListener("mousemove", Ms), window.removeEventListener("mouseup", FM), null === ss || void 0 === ss || ss.classList.remove("DocsSidebarResizing")
          }
        }), [vM, FM]);
        const XM = (0, Ps.useCallback)((ss => {
          if (ss) {
            const [Ms, qs] = ss.slice(1).split("-");
            qs && (es.current = {
              docId: Ms,
              subsection: qs
            }), Ms && bM(Ms)
          }
        }), [bM]);
        (0, Ps.useEffect)((() => {
          const ss = es.current;
          ss && ps === ss.docId && (setTimeout((() => {
            gM(ss.subsection)
          }), 0), es.current = null)
        })), (0, Ps.useEffect)((() => {
          if (!ns.current) return;
          ns.current.querySelectorAll("a.DocsAnchor").forEach((ss => {
            ss.addEventListener("click", (Ms => {
              Ms.preventDefault(), XM(ss.dataset.id)
            }))
          }))
        }), [ps, XM]);
        const dM = Object.values(Us).find((ss => (null === ss || void 0 === ss ? void 0 : ss.pageStep) === hs));
        return (0, os.jsx)(Gs.g, {
          tutorial: "docsOverview",
          step: null !== (Qs = null === dM || void 0 === dM ? void 0 : dM.pageStep) && void 0 !== Qs ? Qs : "docsPanel",
          text: sM(null !== (Ws = null === dM || void 0 === dM ? void 0 : dM.pageText) && void 0 !== Ws ? Ws : "codeEditor:tutorialDocsPanel"),
          enabled: Ss,
          placement: "left",
          onPrevious: dM ? void 0 : cs,
          children: (0, os.jsxs)("div", {
            className: "DocsPanel",
            ref: Ks,
            children: [(0, os.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, os.jsx)("span", {
                className: "DocsPanelTitle",
                children: sM("general:docs")
              })
            }), (0, os.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, os.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Rs,
                  minWidth: Rs,
                  maxWidth: Rs
                },
                children: [(0, os.jsx)(Ys.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ss => {
                    ks(ss), Ls(0), ls(0)
                  }
                }, Ns), (0, os.jsx)("div", {
                  className: "DocsNavList",
                  children: ws ? rs.map((ss => (0, os.jsxs)("div", {
                    className: gs()("DocsNavItem", "SearchResult", {
                      Active: ss.doc.id === (null === ms || void 0 === ms ? void 0 : ms.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      bM(ss.doc.id)
                    },
                    children: [(0, os.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ss.doc.title, (0, os.jsx)("span", {
                        className: "SearchResultCount",
                        children: ss.matchCount
                      })]
                    }), (0, os.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: is(ss.snippet, Is)
                    })]
                  }, ss.doc.id))) : as.e.map((ss => {
                    const Ms = (0, os.jsxs)("div", {
                        className: gs()("DocsNavItem", {
                          Active: ss.id === (null === ms || void 0 === ms ? void 0 : ms.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          bM(ss.id)
                        },
                        children: [(0, os.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ss.title
                        }), ss.subsections && ss.id === (null === ms || void 0 === ms ? void 0 : ms.id) && As && (0, os.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, os.jsx)(Ds.c, {
                            name: "angle-down"
                          })
                        }), ss.subsections && (ss.id !== (null === ms || void 0 === ms ? void 0 : ms.id) || !As) && (0, os.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, os.jsx)(Ds.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      qs = Us[ss.id];
                    return (0, os.jsxs)(Ps.Fragment, {
                      children: [qs && (0, os.jsx)(Gs.g, {
                        tutorial: "docsOverview",
                        step: qs.tabStep,
                        text: sM(qs.tabText),
                        enabled: Ss,
                        placement: "left",
                        waitForClick: !0,
                        children: Ms
                      }), !qs && Ms, As && ss.subsections && ss.id === (null === ms || void 0 === ms ? void 0 : ms.id) && ss.subsections.map((ss => (0, os.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          gM(ss)
                        },
                        children: ss
                      }, ss)))]
                    }, ss.id)
                  }))
                }), (0, os.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, os.jsx)(ts.f, {
                    tooltipInner: sM("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, os.jsx)(vs.c, {
                      className: "DocsSidebarButton",
                      onClick: Es,
                      children: sM("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, os.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: zM
              }), (0, os.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ws && PM > 0 && (0, os.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, os.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [xs + 1, " / ", PM]
                  }), (0, os.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      YM(-1)
                    },
                    children: "\u25b2"
                  }), (0, os.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      YM(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, os.jsx)("div", {
                  className: "DocsContent",
                  ref: ns,
                  dangerouslySetInnerHTML: {
                    __html: qM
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