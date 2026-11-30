export const id = 624;
export const ids = [624];
export const modules = {
  54311: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Gs
    });
    var Ts = fs(53),
      ws = fs(5871),
      Ds = fs(1839),
      Ks = fs(1165),
      ls = fs.n(Ks),
      Fs = fs(1602),
      vs = fs(1260),
      Us = fs(5845),
      Hs = fs(5859),
      as = fs(5863),
      Bs = fs(1357);

    function Os(ss) {
      return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Us.c.registerLanguage("javascript", Hs.e), Us.c.registerLanguage("typescript", as.c);

    function As(ss, Qs) {
      const fs = Os(ss).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Qs}" title="${fs}" aria-label="${fs}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ms(ss, Qs) {
      const fs = [],
        Ts = ss.toLowerCase(),
        ws = Qs.toLowerCase();
      let Ds = 0;
      for (; Ds < ss.length;) {
        const Ks = Ts.indexOf(ws, Ds);
        if (-1 === Ks) {
          fs.push(ss.slice(Ds));
          break
        }
        Ks > Ds && fs.push(ss.slice(Ds, Ks)), fs.push((0, Bs.jsx)("mark", {
          className: "DocsHighlight",
          children: ss.slice(Ks, Ks + Qs.length)
        }, Ks)), Ds = Ks + Qs.length
      }
      return fs
    }
    var ys = fs(1500),
      es = fs(1531),
      ns = fs(38856),
      Ns = fs(38862);
    const cs = {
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
      Gs = (0, Ts.memo)((function(ss) {
        var Qs, fs, Ks, Hs, as, Gs, Cs;
        let {
          popOutDocs: ks,
          hideDocs: hs,
          tutorialEnabled: Zs
        } = ss;
        const [Ls, ds] = (0, Ts.useState)(ws.b[0].id), ts = (0, Ts.useRef)(null), rs = (0, Ts.useRef)(null), [us, Is] = (0, Ts.useState)(""), [ps, xs] = (0, Ts.useState)(0), [qs, ms] = (0, Ts.useState)(null), [is, Vs] = (0, Ts.useState)(!1), [Es, zs] = (0, Ts.useState)(160), Ys = (0, Ts.useRef)(!1), gs = (0, Ts.useRef)(null), bs = (0, ns.h)("docsOverview"), [Ws, Xs] = (0, Ts.useState)(0), Rs = Object.values(cs).some((ss => (null === ss || void 0 === ss ? void 0 : ss.tabStep) === bs));
        (0, Ts.useEffect)((() => {
          Rs && us.length > 0 && (Is(""), Xs((ss => ss + 1)))
        }), [Rs, us]);
        const Ps = us.length > 0,
          os = (0, Ts.useMemo)((() => function(ss) {
            if (!ss) return [];
            const Qs = ss.toLowerCase(),
              fs = [];
            for (const Ts of ws.b) {
              const ss = Ts.content.toLowerCase();
              let ws = 0,
                Ds = -1,
                Ks = 0,
                ls = ss.indexOf(Qs, Ks);
              for (; - 1 !== ls;) - 1 === Ds && (Ds = ls), ws++, Ks = ls + Qs.length, ls = ss.indexOf(Qs, Ks);
              if (0 === ws) continue;
              const Fs = Math.max(0, Ds - 40),
                vs = Math.min(Ts.content.length, Ds + Qs.length + 40),
                Us = (Fs > 0 ? "..." : "") + Ts.content.slice(Fs, vs).replace(/\n/g, " ") + (vs < Ts.content.length ? "..." : "");
              fs.push({
                doc: Ts,
                matchCount: ws,
                snippet: Us
              })
            }
            return fs.sort(((ss, Qs) => Qs.matchCount - ss.matchCount)), fs
          }(us)), [us]),
          Ss = Ps ? null !== (Qs = null !== (fs = null === (Ks = os.find((ss => ss.doc.id === Ls))) || void 0 === Ks ? void 0 : Ks.doc) && void 0 !== fs ? fs : null === (Hs = os[0]) || void 0 === Hs ? void 0 : Hs.doc) && void 0 !== Qs ? Qs : null : null !== (as = ws.b.find((ss => ss.id === Ls))) && void 0 !== as ? as : ws.b[0],
          {
            t: sQ
          } = (0, vs.D)(),
          QQ = sQ("codeEditor:copySnippet"),
          fQ = (0, Ts.useMemo)((() => Ss ? function(ss, Qs, fs, Ts) {
            let ws = Qs;
            ws = ws.replace(/\r\n/g, "\n");
            const Ds = [];
            ws = ws.replace(/```(\w*)\n([\s\S]*?)```/g, ((ss, Qs, Ts) => {
              const ws = Ds.length;
              let Ks = Os(Ts);
              try {
                Ks = Us.c.highlight(Ts.trimEnd(), {
                  language: Qs
                }).value
              } catch (ls) {
                console.warn("Could not highlight documentation code block", ls)
              }
              return Ds.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Qs}"><code>${Ks}</code></pre>${As(fs,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${ws}\0`
            })), ws = ws.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Qs, Ts, ws) => {
              const Ks = Ds.length,
                ls = 2 === Ts.length ? ws.replace(/^ (.*) $/, "$1") : ws;
              let Fs = Os(ls);
              try {
                "apiReference" !== ss && "callbacks" !== ss || (Fs = Us.c.highlight(ls.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (vs) {
                console.warn("Could not highlight documentation snippet", vs)
              }
              return Ds.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Fs}</code>${As(fs,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Ks}\0`
            })), ws = Os(ws), ws = ws.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), ws = ws.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), ws = ws.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), ws = ws.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), ws = ws.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), ws = ws.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ss, Qs, fs) => fs.startsWith("#") ? `<a class="DocsAnchor" data-id="${fs}">${Qs}</a>` : `<a href="${fs}" target="_blank" rel="noopener noreferrer">${Qs}</a>`)), ws = ws.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ss, Qs, fs, Ts) => `<table class="DocsTable"><thead><tr>${Qs.split("|").slice(1,-1).map((ss=>`<th>${ss.trim()}</th>`)).join("")}</tr></thead><tbody>${Ts.trim().split("\n").map((ss=>`<tr>${ss.split("|").slice(1,-1).map((ss=>`<td>${ss.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), ws = ws.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ss, Qs) => function(ss, Qs) {
              const fs = "*" === Qs,
                Ts = [];
              for (const ls of ss.split("\n")) {
                const ss = ls.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ss && Ts.push({
                  indent: ss[1].replace(/\t/g, "  ").length,
                  content: ss[2]
                })
              }
              let ws = "";
              const Ds = [],
                Ks = fs ? "ol" : "ul";
              for (const {
                  indent: ls,
                  content: Fs
                }
                of Ts) {
                for (; Ds.length > 0 && ls < Ds[Ds.length - 1];) ws += `</${Ks}></li>`, Ds.pop();
                (0 === Ds.length || ls > Ds[Ds.length - 1]) && (Ds.length > 0 && (ws = ws.replace(/<\/li>$/, "")), ws += `<${Ks} class="DocsList">`, Ds.push(ls)), ws += `<li class="DocsListItem">${Fs}</li>`
              }
              for (; Ds.length > 0;) ws += `</${Ks}>`, Ds.pop(), Ds.length > 0 && (ws += "</li>");
              return ws
            }(ss, Qs))), ws = ws.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Ks = 0; Ks < Ds.length; Ks++) ws = ws.replace(`\0PLACEHOLDER_${Ks}\0`, Ds[Ks]);
            if (Ts) {
              const ss = Os(Ts).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Qs = new RegExp(ss, "gi");
              ws = ws.replace(/([^<>]+)(?=<|$)/g, (ss => ss.replace(Qs, (ss => `<mark class="DocsHighlight">${ss}</mark>`))))
            }
            return ws
          }(Ss.id, Ss.content, QQ, Ps ? us : void 0) : ""), [Ss, QQ, Ps, us]);
        (0, Ts.useEffect)((() => {
          const ss = rs.current;
          if (!ss) return;
          const Qs = ss => {
            var Qs, fs, Ts, ws, Ds;
            const Ks = null === (Qs = (fs = ss.target).closest) || void 0 === Qs ? void 0 : Qs.call(fs, ".DocsCopyButton");
            if (!Ks) return;
            ss.preventDefault(), ss.stopPropagation();
            const ls = null !== (Ts = null === (ws = Ks.parentElement) || void 0 === ws || null === (Ds = ws.querySelector("code")) || void 0 === Ds ? void 0 : Ds.textContent) && void 0 !== Ts ? Ts : "";
            navigator.clipboard.writeText(ls.trimEnd()).then((() => {
              Ks.classList.add("Copied"), setTimeout((() => {
                Ks.classList.remove("Copied")
              }), 1500)
            })).catch((ss => {
              console.warn("Could not copy documentation code", ss)
            }))
          };
          return ss.addEventListener("click", Qs, !0), () => {
            ss.removeEventListener("click", Qs, !0)
          }
        }), []);
        const [TQ, wQ] = (0, Ts.useState)(0);
        (0, Ts.useEffect)((() => {
          if (!Ps || !rs.current) return void wQ(0);
          const ss = rs.current.querySelectorAll(".DocsHighlight").length;
          wQ(ss)
        }), [Ps, fQ]), (0, Ts.useEffect)((() => {
          if (null === qs || !rs.current) return;
          ms(null);
          const ss = rs.current.querySelectorAll(".DocsHighlight");
          if (0 === ss.length) return;
          const Qs = Math.min(qs, ss.length - 1);
          xs(Qs), ss.forEach((ss => {
            ss.classList.remove("DocsHighlightActive")
          })), ss[Qs].classList.add("DocsHighlightActive"), ss[Qs].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [qs, fQ]);
        const DQ = (0, Ts.useCallback)((ss => {
            if (!rs.current) return;
            const Qs = rs.current.querySelectorAll(".DocsHighlight");
            if (0 === Qs.length) return;
            const fs = (ps + ss + Qs.length) % Qs.length;
            xs(fs), ms(fs)
          }), [ps]),
          KQ = (0, Ts.useCallback)((ss => {
            var Qs;
            const fs = null === (Qs = cs[ss]) || void 0 === Qs ? void 0 : Qs.tabStep;
            fs && fs === bs && (0, Ns.g)(fs), ss !== Ls ? (Vs(!0), ds(ss), xs(0), rs.current && (rs.current.scrollTop = 0), Ps && ms(0)) : Vs(!is)
          }), [Ps, Ls, is, bs]),
          lQ = (0, Ts.useCallback)((ss => {
            var Qs;
            const fs = Array.from((null === (Qs = rs.current) || void 0 === Qs ? void 0 : Qs.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Qs => {
              var fs;
              return null === (fs = Qs.textContent) || void 0 === fs ? void 0 : fs.includes(ss)
            }));
            fs && fs.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [rs]),
          FQ = (0, Ts.useCallback)((ss => {
            var Qs, fs;
            const Ts = null !== (Qs = null === (fs = ts.current) || void 0 === fs ? void 0 : fs.clientWidth) && void 0 !== Qs ? Qs : window.innerWidth,
              ws = Math.max(120, Ts - 200);
            return Math.min(Math.max(ss, 120), ws)
          }), []),
          vQ = (0, Ts.useCallback)((() => {
            var ss;
            Ys.current && (Ys.current = !1, null === (ss = ts.current) || void 0 === ss || ss.classList.remove("DocsSidebarResizing"))
          }), []),
          UQ = (0, Ts.useCallback)((ss => {
            var Qs;
            ss.preventDefault(), Ys.current = !0, null === (Qs = ts.current) || void 0 === Qs || Qs.classList.add("DocsSidebarResizing")
          }), []);
        (0, Ts.useEffect)((() => {
          const ss = ts.current,
            Qs = ss => {
              if (!Ys.current || !ts.current) return;
              const Qs = ts.current.getBoundingClientRect().left;
              zs(FQ(ss.clientX - Qs))
            };
          return window.addEventListener("mousemove", Qs), window.addEventListener("mouseup", vQ), () => {
            window.removeEventListener("mousemove", Qs), window.removeEventListener("mouseup", vQ), null === ss || void 0 === ss || ss.classList.remove("DocsSidebarResizing")
          }
        }), [FQ, vQ]);
        const HQ = (0, Ts.useCallback)((ss => {
          if (ss) {
            const [Qs, fs] = ss.slice(1).split("-");
            fs && (gs.current = {
              docId: Qs,
              subsection: fs
            }), Qs && KQ(Qs)
          }
        }), [KQ]);
        (0, Ts.useEffect)((() => {
          const ss = gs.current;
          ss && Ls === ss.docId && (setTimeout((() => {
            lQ(ss.subsection)
          }), 0), gs.current = null)
        })), (0, Ts.useEffect)((() => {
          if (!rs.current) return;
          rs.current.querySelectorAll("a.DocsAnchor").forEach((ss => {
            ss.addEventListener("click", (Qs => {
              Qs.preventDefault(), HQ(ss.dataset.id)
            }))
          }))
        }), [Ls, HQ]);
        const aQ = Object.values(cs).find((ss => (null === ss || void 0 === ss ? void 0 : ss.pageStep) === bs));
        return (0, Bs.jsx)(ns.e, {
          tutorial: "docsOverview",
          step: null !== (Gs = null === aQ || void 0 === aQ ? void 0 : aQ.pageStep) && void 0 !== Gs ? Gs : "docsPanel",
          text: sQ(null !== (Cs = null === aQ || void 0 === aQ ? void 0 : aQ.pageText) && void 0 !== Cs ? Cs : "codeEditor:tutorialDocsPanel"),
          enabled: Zs,
          placement: "left",
          onPrevious: aQ ? void 0 : hs,
          children: (0, Bs.jsxs)("div", {
            className: "DocsPanel",
            ref: ts,
            children: [(0, Bs.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: Es,
                minWidth: Es,
                maxWidth: Es
              },
              children: [(0, Bs.jsx)(Ds.e, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: ss => {
                  Is(ss), xs(0), ms(0)
                }
              }, Ws), (0, Bs.jsx)("div", {
                className: "DocsNavList",
                children: Ps ? os.map((ss => (0, Bs.jsxs)("div", {
                  className: ls()("DocsNavItem", "SearchResult", {
                    Active: ss.doc.id === (null === Ss || void 0 === Ss ? void 0 : Ss.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    KQ(ss.doc.id)
                  },
                  children: [(0, Bs.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [ss.doc.title, (0, Bs.jsx)("span", {
                      className: "SearchResultCount",
                      children: ss.matchCount
                    })]
                  }), (0, Bs.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: Ms(ss.snippet, us)
                  })]
                }, ss.doc.id))) : ws.b.map((ss => {
                  const Qs = (0, Bs.jsxs)("div", {
                      className: ls()("DocsNavItem", {
                        Active: ss.id === (null === Ss || void 0 === Ss ? void 0 : Ss.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        KQ(ss.id)
                      },
                      children: [(0, Bs.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: ss.title
                      }), ss.subsections && ss.id === (null === Ss || void 0 === Ss ? void 0 : Ss.id) && is && (0, Bs.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, Bs.jsx)(ys.e, {
                          name: "angle-down"
                        })
                      }), ss.subsections && (ss.id !== (null === Ss || void 0 === Ss ? void 0 : Ss.id) || !is) && (0, Bs.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, Bs.jsx)(ys.e, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    fs = cs[ss.id];
                  return (0, Bs.jsxs)(Ts.Fragment, {
                    children: [fs && (0, Bs.jsx)(ns.e, {
                      tutorial: "docsOverview",
                      step: fs.tabStep,
                      text: sQ(fs.tabText),
                      enabled: Zs,
                      placement: "left",
                      waitForClick: !0,
                      children: Qs
                    }), !fs && Qs, is && ss.subsections && ss.id === (null === Ss || void 0 === Ss ? void 0 : Ss.id) && ss.subsections.map((ss => (0, Bs.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        lQ(ss)
                      },
                      children: ss
                    }, ss)))]
                  }, ss.id)
                }))
              }), (0, Bs.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, Bs.jsx)(es.h, {
                  tooltipInner: sQ("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, Bs.jsx)(Fs.h, {
                    className: "DocsSidebarButton",
                    onClick: ks,
                    children: sQ("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, Bs.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: UQ
            }), (0, Bs.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [Ps && TQ > 0 && (0, Bs.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, Bs.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [ps + 1, " / ", TQ]
                }), (0, Bs.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    DQ(-1)
                  },
                  children: "\u25b2"
                }), (0, Bs.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    DQ(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, Bs.jsx)("div", {
                className: "DocsContent",
                ref: rs,
                dangerouslySetInnerHTML: {
                  __html: fQ
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);