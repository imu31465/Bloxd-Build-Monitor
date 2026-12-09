export const id = 667;
export const ids = [667];
export const modules = {
  57482: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Yt
    });
    var Lt = ht(64),
      Rt = ht(7091),
      At = ht(2084),
      bt = ht(1330),
      Ut = ht.n(bt),
      Gt = ht(1762),
      et = ht(1418),
      kt = ht(7069),
      mt = ht(7081),
      Tt = ht(7087),
      Ot = ht(1504);

    function rt(tt) {
      return tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    kt.c.registerLanguage("javascript", mt.b), kt.c.registerLanguage("typescript", Tt.c);

    function ft(tt, pt) {
      const ht = rt(tt).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${pt}" title="${ht}" aria-label="${ht}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Kt(tt, pt) {
      const ht = [],
        Lt = tt.toLowerCase(),
        Rt = pt.toLowerCase();
      let At = 0;
      for (; At < tt.length;) {
        const bt = Lt.indexOf(Rt, At);
        if (-1 === bt) {
          ht.push(tt.slice(At));
          break
        }
        bt > At && ht.push(tt.slice(At, bt)), ht.push((0, Ot.jsx)("mark", {
          className: "DocsHighlight",
          children: tt.slice(bt, bt + pt.length)
        }, bt)), At = bt + pt.length
      }
      return ht
    }
    var it = ht(1679),
      qt = ht(1646),
      ot = ht(41020),
      It = ht(41029);
    const Qt = {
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
      Yt = (0, Lt.memo)((function(tt) {
        var pt, ht, bt, mt, Tt, Yt, Bt;
        let {
          popOutDocs: Dt,
          hideDocs: Mt,
          tutorialEnabled: Ct
        } = tt;
        const [jt, lt] = (0, Lt.useState)(Rt.e[0].id), Xt = (0, Lt.useRef)(null), st = (0, Lt.useRef)(null), [dt, Wt] = (0, Lt.useState)(""), [ut, Pt] = (0, Lt.useState)(0), [gt, Ft] = (0, Lt.useState)(null), [nt, vt] = (0, Lt.useState)(!1), [Zt, yt] = (0, Lt.useState)(160), Nt = (0, Lt.useRef)(!1), wt = (0, Lt.useRef)(null), xt = (0, ot.m)("docsOverview"), [Ht, Vt] = (0, Lt.useState)(0), ct = Object.values(Qt).some((tt => (null === tt || void 0 === tt ? void 0 : tt.tabStep) === xt));
        (0, Lt.useEffect)((() => {
          ct && dt.length > 0 && (Wt(""), Vt((tt => tt + 1)))
        }), [ct, dt]);
        const zt = dt.length > 0,
          Et = (0, Lt.useMemo)((() => function(tt) {
            if (!tt) return [];
            const pt = tt.toLowerCase(),
              ht = [];
            for (const Lt of Rt.e) {
              const tt = Lt.content.toLowerCase();
              let Rt = 0,
                At = -1,
                bt = 0,
                Ut = tt.indexOf(pt, bt);
              for (; - 1 !== Ut;) - 1 === At && (At = Ut), Rt++, bt = Ut + pt.length, Ut = tt.indexOf(pt, bt);
              if (0 === Rt) continue;
              const Gt = Math.max(0, At - 40),
                et = Math.min(Lt.content.length, At + pt.length + 40),
                kt = (Gt > 0 ? "..." : "") + Lt.content.slice(Gt, et).replace(/\n/g, " ") + (et < Lt.content.length ? "..." : "");
              ht.push({
                doc: Lt,
                matchCount: Rt,
                snippet: kt
              })
            }
            return ht.sort(((tt, pt) => pt.matchCount - tt.matchCount)), ht
          }(dt)), [dt]),
          St = zt ? null !== (pt = null !== (ht = null === (bt = Et.find((tt => tt.doc.id === jt))) || void 0 === bt ? void 0 : bt.doc) && void 0 !== ht ? ht : null === (mt = Et[0]) || void 0 === mt ? void 0 : mt.doc) && void 0 !== pt ? pt : null : null !== (Tt = Rt.e.find((tt => tt.id === jt))) && void 0 !== Tt ? Tt : Rt.e[0],
          {
            t: Jt
          } = (0, et.A)(),
          tp = Jt("codeEditor:copySnippet"),
          pp = (0, Lt.useMemo)((() => St ? function(tt, pt, ht, Lt) {
            let Rt = pt;
            Rt = Rt.replace(/\r\n/g, "\n");
            const At = [];
            Rt = Rt.replace(/```(\w*)\n([\s\S]*?)```/g, ((tt, pt, Lt) => {
              const Rt = At.length;
              let bt = rt(Lt);
              try {
                bt = kt.c.highlight(Lt.trimEnd(), {
                  language: pt
                }).value
              } catch (Ut) {
                console.warn("Could not highlight documentation code block", Ut)
              }
              return At.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${pt}"><code>${bt}</code></pre>${ft(ht,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Rt}\0`
            })), Rt = Rt.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((pt, Lt, Rt) => {
              const bt = At.length,
                Ut = 2 === Lt.length ? Rt.replace(/^ (.*) $/, "$1") : Rt;
              let Gt = rt(Ut);
              try {
                "apiReference" !== tt && "callbacks" !== tt || (Gt = kt.c.highlight(Ut.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (et) {
                console.warn("Could not highlight documentation snippet", et)
              }
              return At.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Gt}</code>${ft(ht,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${bt}\0`
            })), Rt = rt(Rt), Rt = Rt.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Rt = Rt.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Rt = Rt.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Rt = Rt.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Rt = Rt.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Rt = Rt.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((tt, pt, ht) => ht.startsWith("#") ? `<a class="DocsAnchor" data-id="${ht}">${pt}</a>` : `<a href="${ht}" target="_blank" rel="noopener noreferrer">${pt}</a>`)), Rt = Rt.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((tt, pt, ht, Lt) => `<table class="DocsTable"><thead><tr>${pt.split("|").slice(1,-1).map((tt=>`<th>${tt.trim()}</th>`)).join("")}</tr></thead><tbody>${Lt.trim().split("\n").map((tt=>`<tr>${tt.split("|").slice(1,-1).map((tt=>`<td>${tt.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Rt = Rt.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((tt, pt) => function(tt, pt) {
              const ht = "*" === pt,
                Lt = [];
              for (const Ut of tt.split("\n")) {
                const tt = Ut.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                tt && Lt.push({
                  indent: tt[1].replace(/\t/g, "  ").length,
                  content: tt[2]
                })
              }
              let Rt = "";
              const At = [],
                bt = ht ? "ol" : "ul";
              for (const {
                  indent: Ut,
                  content: Gt
                }
                of Lt) {
                for (; At.length > 0 && Ut < At[At.length - 1];) Rt += `</${bt}></li>`, At.pop();
                (0 === At.length || Ut > At[At.length - 1]) && (At.length > 0 && (Rt = Rt.replace(/<\/li>$/, "")), Rt += `<${bt} class="DocsList">`, At.push(Ut)), Rt += `<li class="DocsListItem">${Gt}</li>`
              }
              for (; At.length > 0;) Rt += `</${bt}>`, At.pop(), At.length > 0 && (Rt += "</li>");
              return Rt
            }(tt, pt))), Rt = Rt.replace(/\n{2,}/g, "\n<br/>\n");
            for (let bt = 0; bt < At.length; bt++) Rt = Rt.replace(`\0PLACEHOLDER_${bt}\0`, At[bt]);
            if (Lt) {
              const tt = rt(Lt).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                pt = new RegExp(tt, "gi");
              Rt = Rt.replace(/([^<>]+)(?=<|$)/g, (tt => tt.replace(pt, (tt => `<mark class="DocsHighlight">${tt}</mark>`))))
            }
            return Rt
          }(St.id, St.content, tp, zt ? dt : void 0) : ""), [St, tp, zt, dt]);
        (0, Lt.useEffect)((() => {
          const tt = st.current;
          if (!tt) return;
          const pt = tt => {
            var pt, ht, Lt, Rt, At;
            const bt = null === (pt = (ht = tt.target).closest) || void 0 === pt ? void 0 : pt.call(ht, ".DocsCopyButton");
            if (!bt) return;
            tt.preventDefault(), tt.stopPropagation();
            const Ut = null !== (Lt = null === (Rt = bt.parentElement) || void 0 === Rt || null === (At = Rt.querySelector("code")) || void 0 === At ? void 0 : At.textContent) && void 0 !== Lt ? Lt : "";
            navigator.clipboard.writeText(Ut.trimEnd()).then((() => {
              bt.classList.add("Copied"), setTimeout((() => {
                bt.classList.remove("Copied")
              }), 1500)
            })).catch((tt => {
              console.warn("Could not copy documentation code", tt)
            }))
          };
          return tt.addEventListener("click", pt, !0), () => {
            tt.removeEventListener("click", pt, !0)
          }
        }), []);
        const [hp, Lp] = (0, Lt.useState)(0);
        (0, Lt.useEffect)((() => {
          if (!zt || !st.current) return void Lp(0);
          const tt = st.current.querySelectorAll(".DocsHighlight").length;
          Lp(tt)
        }), [zt, pp]), (0, Lt.useEffect)((() => {
          if (null === gt || !st.current) return;
          Ft(null);
          const tt = st.current.querySelectorAll(".DocsHighlight");
          if (0 === tt.length) return;
          const pt = Math.min(gt, tt.length - 1);
          Pt(pt), tt.forEach((tt => {
            tt.classList.remove("DocsHighlightActive")
          })), tt[pt].classList.add("DocsHighlightActive"), tt[pt].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [gt, pp]);
        const Rp = (0, Lt.useCallback)((tt => {
            if (!st.current) return;
            const pt = st.current.querySelectorAll(".DocsHighlight");
            if (0 === pt.length) return;
            const ht = (ut + tt + pt.length) % pt.length;
            Pt(ht), Ft(ht)
          }), [ut]),
          Ap = (0, Lt.useCallback)((tt => {
            var pt;
            const ht = null === (pt = Qt[tt]) || void 0 === pt ? void 0 : pt.tabStep;
            ht && ht === xt && (0, It.f)(ht), tt !== jt ? (vt(!0), lt(tt), Pt(0), st.current && (st.current.scrollTop = 0), zt && Ft(0)) : vt(!nt)
          }), [zt, jt, nt, xt]),
          bp = (0, Lt.useCallback)((tt => {
            var pt;
            const ht = Array.from((null === (pt = st.current) || void 0 === pt ? void 0 : pt.querySelectorAll(".DocsH2, .DocsH3")) || []).find((pt => {
              var ht;
              return null === (ht = pt.textContent) || void 0 === ht ? void 0 : ht.includes(tt)
            }));
            ht && ht.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [st]),
          Up = (0, Lt.useCallback)((tt => {
            var pt, ht;
            const Lt = null !== (pt = null === (ht = Xt.current) || void 0 === ht ? void 0 : ht.clientWidth) && void 0 !== pt ? pt : window.innerWidth,
              Rt = Math.max(120, Lt - 200);
            return Math.min(Math.max(tt, 120), Rt)
          }), []),
          Gp = (0, Lt.useCallback)((() => {
            var tt;
            Nt.current && (Nt.current = !1, null === (tt = Xt.current) || void 0 === tt || tt.classList.remove("DocsSidebarResizing"))
          }), []),
          ep = (0, Lt.useCallback)((tt => {
            var pt;
            tt.preventDefault(), Nt.current = !0, null === (pt = Xt.current) || void 0 === pt || pt.classList.add("DocsSidebarResizing")
          }), []);
        (0, Lt.useEffect)((() => {
          const tt = Xt.current,
            pt = tt => {
              if (!Nt.current || !Xt.current) return;
              const pt = Xt.current.getBoundingClientRect().left;
              yt(Up(tt.clientX - pt))
            };
          return window.addEventListener("mousemove", pt), window.addEventListener("mouseup", Gp), () => {
            window.removeEventListener("mousemove", pt), window.removeEventListener("mouseup", Gp), null === tt || void 0 === tt || tt.classList.remove("DocsSidebarResizing")
          }
        }), [Up, Gp]);
        const kp = (0, Lt.useCallback)((tt => {
          if (tt) {
            const [pt, ht] = tt.slice(1).split("-");
            ht && (wt.current = {
              docId: pt,
              subsection: ht
            }), pt && Ap(pt)
          }
        }), [Ap]);
        (0, Lt.useEffect)((() => {
          const tt = wt.current;
          tt && jt === tt.docId && (setTimeout((() => {
            bp(tt.subsection)
          }), 0), wt.current = null)
        })), (0, Lt.useEffect)((() => {
          if (!st.current) return;
          st.current.querySelectorAll("a.DocsAnchor").forEach((tt => {
            tt.addEventListener("click", (pt => {
              pt.preventDefault(), kp(tt.dataset.id)
            }))
          }))
        }), [jt, kp]);
        const mp = Object.values(Qt).find((tt => (null === tt || void 0 === tt ? void 0 : tt.pageStep) === xt));
        return (0, Ot.jsx)(ot.j, {
          tutorial: "docsOverview",
          step: null !== (Yt = null === mp || void 0 === mp ? void 0 : mp.pageStep) && void 0 !== Yt ? Yt : "docsPanel",
          text: Jt(null !== (Bt = null === mp || void 0 === mp ? void 0 : mp.pageText) && void 0 !== Bt ? Bt : "codeEditor:tutorialDocsPanel"),
          enabled: Ct,
          placement: "left",
          onPrevious: mp ? void 0 : Mt,
          children: (0, Ot.jsxs)("div", {
            className: "DocsPanel",
            ref: Xt,
            children: [(0, Ot.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Ot.jsx)("span", {
                className: "DocsPanelTitle",
                children: Jt("general:docs")
              })
            }), (0, Ot.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Ot.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Zt,
                  minWidth: Zt,
                  maxWidth: Zt
                },
                children: [(0, Ot.jsx)(At.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: tt => {
                    Wt(tt), Pt(0), Ft(0)
                  }
                }, Ht), (0, Ot.jsx)("div", {
                  className: "DocsNavList",
                  children: zt ? Et.map((tt => (0, Ot.jsxs)("div", {
                    className: Ut()("DocsNavItem", "SearchResult", {
                      Active: tt.doc.id === (null === St || void 0 === St ? void 0 : St.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Ap(tt.doc.id)
                    },
                    children: [(0, Ot.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [tt.doc.title, (0, Ot.jsx)("span", {
                        className: "SearchResultCount",
                        children: tt.matchCount
                      })]
                    }), (0, Ot.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Kt(tt.snippet, dt)
                    })]
                  }, tt.doc.id))) : Rt.e.map((tt => {
                    const pt = (0, Ot.jsxs)("div", {
                        className: Ut()("DocsNavItem", {
                          Active: tt.id === (null === St || void 0 === St ? void 0 : St.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Ap(tt.id)
                        },
                        children: [(0, Ot.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: tt.title
                        }), tt.subsections && tt.id === (null === St || void 0 === St ? void 0 : St.id) && nt && (0, Ot.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Ot.jsx)(it.e, {
                            name: "angle-down"
                          })
                        }), tt.subsections && (tt.id !== (null === St || void 0 === St ? void 0 : St.id) || !nt) && (0, Ot.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Ot.jsx)(it.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      ht = Qt[tt.id];
                    return (0, Ot.jsxs)(Lt.Fragment, {
                      children: [ht && (0, Ot.jsx)(ot.j, {
                        tutorial: "docsOverview",
                        step: ht.tabStep,
                        text: Jt(ht.tabText),
                        enabled: Ct,
                        placement: "left",
                        waitForClick: !0,
                        children: pt
                      }), !ht && pt, nt && tt.subsections && tt.id === (null === St || void 0 === St ? void 0 : St.id) && tt.subsections.map((tt => (0, Ot.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          bp(tt)
                        },
                        children: tt
                      }, tt)))]
                    }, tt.id)
                  }))
                }), (0, Ot.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Ot.jsx)(qt.d, {
                    tooltipInner: Jt("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Ot.jsx)(Gt.e, {
                      className: "DocsSidebarButton",
                      onClick: Dt,
                      children: Jt("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Ot.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: ep
              }), (0, Ot.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [zt && hp > 0 && (0, Ot.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Ot.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [ut + 1, " / ", hp]
                  }), (0, Ot.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Rp(-1)
                    },
                    children: "\u25b2"
                  }), (0, Ot.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Rp(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Ot.jsx)("div", {
                  className: "DocsContent",
                  ref: st,
                  dangerouslySetInnerHTML: {
                    __html: pp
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
for (const tt in modules) Object.freeze(modules[tt]);