export const id = 620;
export const ids = [620];
export const modules = {
  53855: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Bt
    });
    var dt = bt(44),
      qt = bt(5552),
      Kt = bt(1814),
      Wt = bt(1116),
      Dt = bt.n(Wt),
      Qt = bt(1545),
      Ct = bt(1204),
      Jt = bt(5520),
      Vt = bt(5531),
      pt = bt(5538),
      It = bt(1317);

    function Tt(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Jt.e.registerLanguage("javascript", Vt.d), Jt.e.registerLanguage("typescript", pt.e);

    function nt(tt, jt) {
      const bt = Tt(tt).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${jt}" title="${bt}" aria-label="${bt}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function ot(tt, jt) {
      const bt = [],
        dt = tt.toLowerCase(),
        qt = jt.toLowerCase();
      let Kt = 0;
      for (; Kt < tt.length;) {
        const Wt = dt.indexOf(qt, Kt);
        if (-1 === Wt) {
          bt.push(tt.slice(Kt));
          break
        }
        Wt > Kt && bt.push(tt.slice(Kt, Wt)), bt.push((0, It.jsx)("mark", {
          className: "DocsHighlight",
          children: tt.slice(Wt, Wt + jt.length)
        }, Wt)), Kt = Wt + jt.length
      }
      return bt
    }
    var rt = bt(1434),
      it = bt(1473),
      Rt = bt(38340),
      zt = bt(38344);
    const lt = {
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
      Bt = (0, dt.memo)((function(tt) {
        var jt, bt, Wt, Vt, pt, Bt, Yt;
        let {
          popOutDocs: Nt,
          hideDocs: vt,
          tutorialEnabled: Ot
        } = tt;
        const [St, Mt] = (0, dt.useState)(qt.c[0].id), Ht = (0, dt.useRef)(null), ct = (0, dt.useRef)(null), [st, mt] = (0, dt.useState)(""), [et, Ut] = (0, dt.useState)(0), [Gt, xt] = (0, dt.useState)(null), [ht, Zt] = (0, dt.useState)(!1), [Pt, ut] = (0, dt.useState)(160), gt = (0, dt.useRef)(!1), Xt = (0, dt.useRef)(null), Et = (0, Rt.o)("docsOverview"), [Ft, yt] = (0, dt.useState)(0), Lt = Object.values(lt).some((tt => (null === tt || void 0 === tt ? void 0 : tt.tabStep) === Et));
        (0, dt.useEffect)((() => {
          Lt && st.length > 0 && (mt(""), yt((tt => tt + 1)))
        }), [Lt, st]);
        const kt = st.length > 0,
          ft = (0, dt.useMemo)((() => function(tt) {
            if (!tt) return [];
            const jt = tt.toLowerCase(),
              bt = [];
            for (const dt of qt.c) {
              const tt = dt.content.toLowerCase();
              let qt = 0,
                Kt = -1,
                Wt = 0,
                Dt = tt.indexOf(jt, Wt);
              for (; - 1 !== Dt;) - 1 === Kt && (Kt = Dt), qt++, Wt = Dt + jt.length, Dt = tt.indexOf(jt, Wt);
              if (0 === qt) continue;
              const Qt = Math.max(0, Kt - 40),
                Ct = Math.min(dt.content.length, Kt + jt.length + 40),
                Jt = (Qt > 0 ? "..." : "") + dt.content.slice(Qt, Ct).replace(/\n/g, " ") + (Ct < dt.content.length ? "..." : "");
              bt.push({
                doc: dt,
                matchCount: qt,
                snippet: Jt
              })
            }
            return bt.sort(((tt, jt) => jt.matchCount - tt.matchCount)), bt
          }(st)), [st]),
          wt = kt ? null !== (jt = null !== (bt = null === (Wt = ft.find((tt => tt.doc.id === St))) || void 0 === Wt ? void 0 : Wt.doc) && void 0 !== bt ? bt : null === (Vt = ft[0]) || void 0 === Vt ? void 0 : Vt.doc) && void 0 !== jt ? jt : null : null !== (pt = qt.c.find((tt => tt.id === St))) && void 0 !== pt ? pt : qt.c[0],
          {
            t: At
          } = (0, Ct.J)(),
          tj = At("codeEditor:copySnippet"),
          jj = (0, dt.useMemo)((() => wt ? function(tt, jt, bt, dt) {
            let qt = jt;
            qt = qt.replace(/\r\n/g, "\n");
            const Kt = [];
            qt = qt.replace(/```(\w*)\n([\s\S]*?)```/g, ((tt, jt, dt) => {
              const qt = Kt.length;
              let Wt = Tt(dt);
              try {
                Wt = Jt.e.highlight(dt.trimEnd(), {
                  language: jt
                }).value
              } catch (Dt) {
                console.warn("Could not highlight documentation code block", Dt)
              }
              return Kt.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${jt}"><code>${Wt}</code></pre>${nt(bt,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${qt}\0`
            })), qt = qt.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((jt, dt, qt) => {
              const Wt = Kt.length,
                Dt = 2 === dt.length ? qt.replace(/^ (.*) $/, "$1") : qt;
              let Qt = Tt(Dt);
              try {
                "apiReference" !== tt && "callbacks" !== tt || (Qt = Jt.e.highlight(Dt.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Ct) {
                console.warn("Could not highlight documentation snippet", Ct)
              }
              return Kt.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Qt}</code>${nt(bt,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Wt}\0`
            })), qt = Tt(qt), qt = qt.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), qt = qt.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), qt = qt.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), qt = qt.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), qt = qt.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), qt = qt.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((tt, jt, bt) => bt.startsWith("#") ? `<a class="DocsAnchor" data-id="${bt}">${jt}</a>` : `<a href="${bt}" target="_blank" rel="noopener noreferrer">${jt}</a>`)), qt = qt.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((tt, jt, bt, dt) => `<table class="DocsTable"><thead><tr>${jt.split("|").slice(1,-1).map((tt=>`<th>${tt.trim()}</th>`)).join("")}</tr></thead><tbody>${dt.trim().split("\n").map((tt=>`<tr>${tt.split("|").slice(1,-1).map((tt=>`<td>${tt.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), qt = qt.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((tt, jt) => function(tt, jt) {
              const bt = "*" === jt,
                dt = [];
              for (const Dt of tt.split("\n")) {
                const tt = Dt.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                tt && dt.push({
                  indent: tt[1].replace(/\t/g, "  ").length,
                  content: tt[2]
                })
              }
              let qt = "";
              const Kt = [],
                Wt = bt ? "ol" : "ul";
              for (const {
                  indent: Dt,
                  content: Qt
                }
                of dt) {
                for (; Kt.length > 0 && Dt < Kt[Kt.length - 1];) qt += `</${Wt}></li>`, Kt.pop();
                (0 === Kt.length || Dt > Kt[Kt.length - 1]) && (Kt.length > 0 && (qt = qt.replace(/<\/li>$/, "")), qt += `<${Wt} class="DocsList">`, Kt.push(Dt)), qt += `<li class="DocsListItem">${Qt}</li>`
              }
              for (; Kt.length > 0;) qt += `</${Wt}>`, Kt.pop(), Kt.length > 0 && (qt += "</li>");
              return qt
            }(tt, jt))), qt = qt.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Wt = 0; Wt < Kt.length; Wt++) qt = qt.replace(`\0PLACEHOLDER_${Wt}\0`, Kt[Wt]);
            if (dt) {
              const tt = Tt(dt).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                jt = new RegExp(tt, "gi");
              qt = qt.replace(/([^<>]+)(?=<|$)/g, (tt => tt.replace(jt, (tt => `<mark class="DocsHighlight">${tt}</mark>`))))
            }
            return qt
          }(wt.id, wt.content, tj, kt ? st : void 0) : ""), [wt, tj, kt, st]);
        (0, dt.useEffect)((() => {
          const tt = ct.current;
          if (!tt) return;
          const jt = tt => {
            var jt, bt, dt, qt, Kt;
            const Wt = null === (jt = (bt = tt.target).closest) || void 0 === jt ? void 0 : jt.call(bt, ".DocsCopyButton");
            if (!Wt) return;
            tt.preventDefault(), tt.stopPropagation();
            const Dt = null !== (dt = null === (qt = Wt.parentElement) || void 0 === qt || null === (Kt = qt.querySelector("code")) || void 0 === Kt ? void 0 : Kt.textContent) && void 0 !== dt ? dt : "";
            navigator.clipboard.writeText(Dt.trimEnd()).then((() => {
              Wt.classList.add("Copied"), setTimeout((() => {
                Wt.classList.remove("Copied")
              }), 1500)
            })).catch((tt => {
              console.warn("Could not copy documentation code", tt)
            }))
          };
          return tt.addEventListener("click", jt, !0), () => {
            tt.removeEventListener("click", jt, !0)
          }
        }), []);
        const [bj, dj] = (0, dt.useState)(0);
        (0, dt.useEffect)((() => {
          if (!kt || !ct.current) return void dj(0);
          const tt = ct.current.querySelectorAll(".DocsHighlight").length;
          dj(tt)
        }), [kt, jj]), (0, dt.useEffect)((() => {
          if (null === Gt || !ct.current) return;
          xt(null);
          const tt = ct.current.querySelectorAll(".DocsHighlight");
          if (0 === tt.length) return;
          const jt = Math.min(Gt, tt.length - 1);
          Ut(jt), tt.forEach((tt => {
            tt.classList.remove("DocsHighlightActive")
          })), tt[jt].classList.add("DocsHighlightActive"), tt[jt].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Gt, jj]);
        const qj = (0, dt.useCallback)((tt => {
            if (!ct.current) return;
            const jt = ct.current.querySelectorAll(".DocsHighlight");
            if (0 === jt.length) return;
            const bt = (et + tt + jt.length) % jt.length;
            Ut(bt), xt(bt)
          }), [et]),
          Kj = (0, dt.useCallback)((tt => {
            var jt;
            const bt = null === (jt = lt[tt]) || void 0 === jt ? void 0 : jt.tabStep;
            bt && bt === Et && (0, zt.f)(bt), tt !== St ? (Zt(!0), Mt(tt), Ut(0), ct.current && (ct.current.scrollTop = 0), kt && xt(0)) : Zt(!ht)
          }), [kt, St, ht, Et]),
          Wj = (0, dt.useCallback)((tt => {
            var jt;
            const bt = Array.from((null === (jt = ct.current) || void 0 === jt ? void 0 : jt.querySelectorAll(".DocsH2, .DocsH3")) || []).find((jt => {
              var bt;
              return null === (bt = jt.textContent) || void 0 === bt ? void 0 : bt.includes(tt)
            }));
            bt && bt.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [ct]),
          Dj = (0, dt.useCallback)((tt => {
            var jt, bt;
            const dt = null !== (jt = null === (bt = Ht.current) || void 0 === bt ? void 0 : bt.clientWidth) && void 0 !== jt ? jt : window.innerWidth,
              qt = Math.max(120, dt - 200);
            return Math.min(Math.max(tt, 120), qt)
          }), []),
          aj = (0, dt.useCallback)((() => {
            var tt;
            gt.current && (gt.current = !1, null === (tt = Ht.current) || void 0 === tt || tt.classList.remove("DocsSidebarResizing"))
          }), []),
          Qj = (0, dt.useCallback)((tt => {
            var jt;
            tt.preventDefault(), gt.current = !0, null === (jt = Ht.current) || void 0 === jt || jt.classList.add("DocsSidebarResizing")
          }), []);
        (0, dt.useEffect)((() => {
          const tt = Ht.current,
            jt = tt => {
              if (!gt.current || !Ht.current) return;
              const jt = Ht.current.getBoundingClientRect().left;
              ut(Dj(tt.clientX - jt))
            };
          return window.addEventListener("mousemove", jt), window.addEventListener("mouseup", aj), () => {
            window.removeEventListener("mousemove", jt), window.removeEventListener("mouseup", aj), null === tt || void 0 === tt || tt.classList.remove("DocsSidebarResizing")
          }
        }), [Dj, aj]);
        const Cj = (0, dt.useCallback)((tt => {
          if (tt) {
            const [jt, bt] = tt.slice(1).split("-");
            bt && (Xt.current = {
              docId: jt,
              subsection: bt
            }), jt && Kj(jt)
          }
        }), [Kj]);
        (0, dt.useEffect)((() => {
          const tt = Xt.current;
          tt && St === tt.docId && (setTimeout((() => {
            Wj(tt.subsection)
          }), 0), Xt.current = null)
        })), (0, dt.useEffect)((() => {
          if (!ct.current) return;
          ct.current.querySelectorAll("a.DocsAnchor").forEach((tt => {
            tt.addEventListener("click", (jt => {
              jt.preventDefault(), Cj(tt.dataset.id)
            }))
          }))
        }), [St, Cj]);
        const Jj = Object.values(lt).find((tt => (null === tt || void 0 === tt ? void 0 : tt.pageStep) === Et));
        return (0, It.jsx)(Rt.l, {
          tutorial: "docsOverview",
          step: null !== (Bt = null === Jj || void 0 === Jj ? void 0 : Jj.pageStep) && void 0 !== Bt ? Bt : "docsPanel",
          text: At(null !== (Yt = null === Jj || void 0 === Jj ? void 0 : Jj.pageText) && void 0 !== Yt ? Yt : "codeEditor:tutorialDocsPanel"),
          enabled: Ot,
          placement: "left",
          onPrevious: Jj ? void 0 : vt,
          children: (0, It.jsxs)("div", {
            className: "DocsPanel",
            ref: Ht,
            children: [(0, It.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: Pt,
                minWidth: Pt,
                maxWidth: Pt
              },
              children: [(0, It.jsx)(Kt.c, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: tt => {
                  mt(tt), Ut(0), xt(0)
                }
              }, Ft), (0, It.jsx)("div", {
                className: "DocsNavList",
                children: kt ? ft.map((tt => (0, It.jsxs)("div", {
                  className: Dt()("DocsNavItem", "SearchResult", {
                    Active: tt.doc.id === (null === wt || void 0 === wt ? void 0 : wt.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Kj(tt.doc.id)
                  },
                  children: [(0, It.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [tt.doc.title, (0, It.jsx)("span", {
                      className: "SearchResultCount",
                      children: tt.matchCount
                    })]
                  }), (0, It.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: ot(tt.snippet, st)
                  })]
                }, tt.doc.id))) : qt.c.map((tt => {
                  const jt = (0, It.jsxs)("div", {
                      className: Dt()("DocsNavItem", {
                        Active: tt.id === (null === wt || void 0 === wt ? void 0 : wt.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        Kj(tt.id)
                      },
                      children: [(0, It.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: tt.title
                      }), tt.subsections && tt.id === (null === wt || void 0 === wt ? void 0 : wt.id) && ht && (0, It.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, It.jsx)(rt.d, {
                          name: "angle-down"
                        })
                      }), tt.subsections && (tt.id !== (null === wt || void 0 === wt ? void 0 : wt.id) || !ht) && (0, It.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, It.jsx)(rt.d, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    bt = lt[tt.id];
                  return (0, It.jsxs)(dt.Fragment, {
                    children: [bt && (0, It.jsx)(Rt.l, {
                      tutorial: "docsOverview",
                      step: bt.tabStep,
                      text: At(bt.tabText),
                      enabled: Ot,
                      placement: "left",
                      waitForClick: !0,
                      children: jt
                    }), !bt && jt, ht && tt.subsections && tt.id === (null === wt || void 0 === wt ? void 0 : wt.id) && tt.subsections.map((tt => (0, It.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        Wj(tt)
                      },
                      children: tt
                    }, tt)))]
                  }, tt.id)
                }))
              }), (0, It.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, It.jsx)(it.f, {
                  tooltipInner: At("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, It.jsx)(Qt.f, {
                    className: "DocsSidebarButton",
                    onClick: Nt,
                    children: At("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, It.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: Qj
            }), (0, It.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [kt && bj > 0 && (0, It.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, It.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [et + 1, " / ", bj]
                }), (0, It.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    qj(-1)
                  },
                  children: "\u25b2"
                }), (0, It.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    qj(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, It.jsx)("div", {
                className: "DocsContent",
                ref: ct,
                dangerouslySetInnerHTML: {
                  __html: jj
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);