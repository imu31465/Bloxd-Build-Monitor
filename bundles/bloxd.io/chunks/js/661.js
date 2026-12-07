export const id = 661;
export const ids = [661];
export const modules = {
  56939: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => xb
    });
    var Yb = Qb(73),
      Vb = Qb(6758),
      Hb = Qb(2100),
      Sb = Qb(1385),
      rb = Qb.n(Sb),
      fb = Qb(1811),
      mb = Qb(1477),
      Ab = Qb(6742),
      Fb = Qb(6751),
      wb = Qb(6756),
      Xb = Qb(1569);

    function Gb(bb) {
      return bb.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Ab.e.registerLanguage("javascript", Fb.c), Ab.e.registerLanguage("typescript", wb.b);

    function Tb(bb, Lb) {
      const Qb = Gb(bb).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Lb}" title="${Qb}" aria-label="${Qb}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function kb(bb, Lb) {
      const Qb = [],
        Yb = bb.toLowerCase(),
        Vb = Lb.toLowerCase();
      let Hb = 0;
      for (; Hb < bb.length;) {
        const Sb = Yb.indexOf(Vb, Hb);
        if (-1 === Sb) {
          Qb.push(bb.slice(Hb));
          break
        }
        Sb > Hb && Qb.push(bb.slice(Hb, Sb)), Qb.push((0, Xb.jsx)("mark", {
          className: "DocsHighlight",
          children: bb.slice(Sb, Sb + Lb.length)
        }, Sb)), Hb = Sb + Lb.length
      }
      return Qb
    }
    var ib = Qb(1729),
      ab = Qb(1710),
      lb = Qb(40411),
      Nb = Qb(40417);
    const sb = {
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
      xb = (0, Yb.memo)((function(bb) {
        var Lb, Qb, Sb, Fb, wb, xb, zb;
        let {
          popOutDocs: Pb,
          hideDocs: gb,
          tutorialEnabled: Jb
        } = bb;
        const [eb, Kb] = (0, Yb.useState)(Vb.d[0].id), pb = (0, Yb.useRef)(null), Mb = (0, Yb.useRef)(null), [ob, jb] = (0, Yb.useState)(""), [Ib, Eb] = (0, Yb.useState)(0), [Ob, Bb] = (0, Yb.useState)(null), [hb, tb] = (0, Yb.useState)(!1), [Cb, qb] = (0, Yb.useState)(160), ub = (0, Yb.useRef)(!1), cb = (0, Yb.useRef)(null), yb = (0, lb.g)("docsOverview"), [Wb, Db] = (0, Yb.useState)(0), Ub = Object.values(sb).some((bb => (null === bb || void 0 === bb ? void 0 : bb.tabStep) === yb));
        (0, Yb.useEffect)((() => {
          Ub && ob.length > 0 && (jb(""), Db((bb => bb + 1)))
        }), [Ub, ob]);
        const Zb = ob.length > 0,
          nb = (0, Yb.useMemo)((() => function(bb) {
            if (!bb) return [];
            const Lb = bb.toLowerCase(),
              Qb = [];
            for (const Yb of Vb.d) {
              const bb = Yb.content.toLowerCase();
              let Vb = 0,
                Hb = -1,
                Sb = 0,
                rb = bb.indexOf(Lb, Sb);
              for (; - 1 !== rb;) - 1 === Hb && (Hb = rb), Vb++, Sb = rb + Lb.length, rb = bb.indexOf(Lb, Sb);
              if (0 === Vb) continue;
              const fb = Math.max(0, Hb - 40),
                mb = Math.min(Yb.content.length, Hb + Lb.length + 40),
                Ab = (fb > 0 ? "..." : "") + Yb.content.slice(fb, mb).replace(/\n/g, " ") + (mb < Yb.content.length ? "..." : "");
              Qb.push({
                doc: Yb,
                matchCount: Vb,
                snippet: Ab
              })
            }
            return Qb.sort(((bb, Lb) => Lb.matchCount - bb.matchCount)), Qb
          }(ob)), [ob]),
          vb = Zb ? null !== (Lb = null !== (Qb = null === (Sb = nb.find((bb => bb.doc.id === eb))) || void 0 === Sb ? void 0 : Sb.doc) && void 0 !== Qb ? Qb : null === (Fb = nb[0]) || void 0 === Fb ? void 0 : Fb.doc) && void 0 !== Lb ? Lb : null : null !== (wb = Vb.d.find((bb => bb.id === eb))) && void 0 !== wb ? wb : Vb.d[0],
          {
            t: Rb
          } = (0, mb.F)(),
          db = Rb("codeEditor:copySnippet"),
          bL = (0, Yb.useMemo)((() => vb ? function(bb, Lb, Qb, Yb) {
            let Vb = Lb;
            Vb = Vb.replace(/\r\n/g, "\n");
            const Hb = [];
            Vb = Vb.replace(/```(\w*)\n([\s\S]*?)```/g, ((bb, Lb, Yb) => {
              const Vb = Hb.length;
              let Sb = Gb(Yb);
              try {
                Sb = Ab.e.highlight(Yb.trimEnd(), {
                  language: Lb
                }).value
              } catch (rb) {
                console.warn("Could not highlight documentation code block", rb)
              }
              return Hb.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Lb}"><code>${Sb}</code></pre>${Tb(Qb,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Vb}\0`
            })), Vb = Vb.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Lb, Yb, Vb) => {
              const Sb = Hb.length,
                rb = 2 === Yb.length ? Vb.replace(/^ (.*) $/, "$1") : Vb;
              let fb = Gb(rb);
              try {
                "apiReference" !== bb && "callbacks" !== bb || (fb = Ab.e.highlight(rb.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (mb) {
                console.warn("Could not highlight documentation snippet", mb)
              }
              return Hb.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${fb}</code>${Tb(Qb,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Sb}\0`
            })), Vb = Gb(Vb), Vb = Vb.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Vb = Vb.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Vb = Vb.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Vb = Vb.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Vb = Vb.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Vb = Vb.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((bb, Lb, Qb) => Qb.startsWith("#") ? `<a class="DocsAnchor" data-id="${Qb}">${Lb}</a>` : `<a href="${Qb}" target="_blank" rel="noopener noreferrer">${Lb}</a>`)), Vb = Vb.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((bb, Lb, Qb, Yb) => `<table class="DocsTable"><thead><tr>${Lb.split("|").slice(1,-1).map((bb=>`<th>${bb.trim()}</th>`)).join("")}</tr></thead><tbody>${Yb.trim().split("\n").map((bb=>`<tr>${bb.split("|").slice(1,-1).map((bb=>`<td>${bb.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Vb = Vb.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((bb, Lb) => function(bb, Lb) {
              const Qb = "*" === Lb,
                Yb = [];
              for (const rb of bb.split("\n")) {
                const bb = rb.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                bb && Yb.push({
                  indent: bb[1].replace(/\t/g, "  ").length,
                  content: bb[2]
                })
              }
              let Vb = "";
              const Hb = [],
                Sb = Qb ? "ol" : "ul";
              for (const {
                  indent: rb,
                  content: fb
                }
                of Yb) {
                for (; Hb.length > 0 && rb < Hb[Hb.length - 1];) Vb += `</${Sb}></li>`, Hb.pop();
                (0 === Hb.length || rb > Hb[Hb.length - 1]) && (Hb.length > 0 && (Vb = Vb.replace(/<\/li>$/, "")), Vb += `<${Sb} class="DocsList">`, Hb.push(rb)), Vb += `<li class="DocsListItem">${fb}</li>`
              }
              for (; Hb.length > 0;) Vb += `</${Sb}>`, Hb.pop(), Hb.length > 0 && (Vb += "</li>");
              return Vb
            }(bb, Lb))), Vb = Vb.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Sb = 0; Sb < Hb.length; Sb++) Vb = Vb.replace(`\0PLACEHOLDER_${Sb}\0`, Hb[Sb]);
            if (Yb) {
              const bb = Gb(Yb).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Lb = new RegExp(bb, "gi");
              Vb = Vb.replace(/([^<>]+)(?=<|$)/g, (bb => bb.replace(Lb, (bb => `<mark class="DocsHighlight">${bb}</mark>`))))
            }
            return Vb
          }(vb.id, vb.content, db, Zb ? ob : void 0) : ""), [vb, db, Zb, ob]);
        (0, Yb.useEffect)((() => {
          const bb = Mb.current;
          if (!bb) return;
          const Lb = bb => {
            var Lb, Qb, Yb, Vb, Hb;
            const Sb = null === (Lb = (Qb = bb.target).closest) || void 0 === Lb ? void 0 : Lb.call(Qb, ".DocsCopyButton");
            if (!Sb) return;
            bb.preventDefault(), bb.stopPropagation();
            const rb = null !== (Yb = null === (Vb = Sb.parentElement) || void 0 === Vb || null === (Hb = Vb.querySelector("code")) || void 0 === Hb ? void 0 : Hb.textContent) && void 0 !== Yb ? Yb : "";
            navigator.clipboard.writeText(rb.trimEnd()).then((() => {
              Sb.classList.add("Copied"), setTimeout((() => {
                Sb.classList.remove("Copied")
              }), 1500)
            })).catch((bb => {
              console.warn("Could not copy documentation code", bb)
            }))
          };
          return bb.addEventListener("click", Lb, !0), () => {
            bb.removeEventListener("click", Lb, !0)
          }
        }), []);
        const [LL, QL] = (0, Yb.useState)(0);
        (0, Yb.useEffect)((() => {
          if (!Zb || !Mb.current) return void QL(0);
          const bb = Mb.current.querySelectorAll(".DocsHighlight").length;
          QL(bb)
        }), [Zb, bL]), (0, Yb.useEffect)((() => {
          if (null === Ob || !Mb.current) return;
          Bb(null);
          const bb = Mb.current.querySelectorAll(".DocsHighlight");
          if (0 === bb.length) return;
          const Lb = Math.min(Ob, bb.length - 1);
          Eb(Lb), bb.forEach((bb => {
            bb.classList.remove("DocsHighlightActive")
          })), bb[Lb].classList.add("DocsHighlightActive"), bb[Lb].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ob, bL]);
        const YL = (0, Yb.useCallback)((bb => {
            if (!Mb.current) return;
            const Lb = Mb.current.querySelectorAll(".DocsHighlight");
            if (0 === Lb.length) return;
            const Qb = (Ib + bb + Lb.length) % Lb.length;
            Eb(Qb), Bb(Qb)
          }), [Ib]),
          VL = (0, Yb.useCallback)((bb => {
            var Lb;
            const Qb = null === (Lb = sb[bb]) || void 0 === Lb ? void 0 : Lb.tabStep;
            Qb && Qb === yb && (0, Nb.h)(Qb), bb !== eb ? (tb(!0), Kb(bb), Eb(0), Mb.current && (Mb.current.scrollTop = 0), Zb && Bb(0)) : tb(!hb)
          }), [Zb, eb, hb, yb]),
          HL = (0, Yb.useCallback)((bb => {
            var Lb;
            const Qb = Array.from((null === (Lb = Mb.current) || void 0 === Lb ? void 0 : Lb.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Lb => {
              var Qb;
              return null === (Qb = Lb.textContent) || void 0 === Qb ? void 0 : Qb.includes(bb)
            }));
            Qb && Qb.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Mb]),
          SL = (0, Yb.useCallback)((bb => {
            var Lb, Qb;
            const Yb = null !== (Lb = null === (Qb = pb.current) || void 0 === Qb ? void 0 : Qb.clientWidth) && void 0 !== Lb ? Lb : window.innerWidth,
              Vb = Math.max(120, Yb - 200);
            return Math.min(Math.max(bb, 120), Vb)
          }), []),
          rL = (0, Yb.useCallback)((() => {
            var bb;
            ub.current && (ub.current = !1, null === (bb = pb.current) || void 0 === bb || bb.classList.remove("DocsSidebarResizing"))
          }), []),
          fL = (0, Yb.useCallback)((bb => {
            var Lb;
            bb.preventDefault(), ub.current = !0, null === (Lb = pb.current) || void 0 === Lb || Lb.classList.add("DocsSidebarResizing")
          }), []);
        (0, Yb.useEffect)((() => {
          const bb = pb.current,
            Lb = bb => {
              if (!ub.current || !pb.current) return;
              const Lb = pb.current.getBoundingClientRect().left;
              qb(SL(bb.clientX - Lb))
            };
          return window.addEventListener("mousemove", Lb), window.addEventListener("mouseup", rL), () => {
            window.removeEventListener("mousemove", Lb), window.removeEventListener("mouseup", rL), null === bb || void 0 === bb || bb.classList.remove("DocsSidebarResizing")
          }
        }), [SL, rL]);
        const mL = (0, Yb.useCallback)((bb => {
          if (bb) {
            const [Lb, Qb] = bb.slice(1).split("-");
            Qb && (cb.current = {
              docId: Lb,
              subsection: Qb
            }), Lb && VL(Lb)
          }
        }), [VL]);
        (0, Yb.useEffect)((() => {
          const bb = cb.current;
          bb && eb === bb.docId && (setTimeout((() => {
            HL(bb.subsection)
          }), 0), cb.current = null)
        })), (0, Yb.useEffect)((() => {
          if (!Mb.current) return;
          Mb.current.querySelectorAll("a.DocsAnchor").forEach((bb => {
            bb.addEventListener("click", (Lb => {
              Lb.preventDefault(), mL(bb.dataset.id)
            }))
          }))
        }), [eb, mL]);
        const AL = Object.values(sb).find((bb => (null === bb || void 0 === bb ? void 0 : bb.pageStep) === yb));
        return (0, Xb.jsx)(lb.f, {
          tutorial: "docsOverview",
          step: null !== (xb = null === AL || void 0 === AL ? void 0 : AL.pageStep) && void 0 !== xb ? xb : "docsPanel",
          text: Rb(null !== (zb = null === AL || void 0 === AL ? void 0 : AL.pageText) && void 0 !== zb ? zb : "codeEditor:tutorialDocsPanel"),
          enabled: Jb,
          placement: "left",
          onPrevious: AL ? void 0 : gb,
          children: (0, Xb.jsxs)("div", {
            className: "DocsPanel",
            ref: pb,
            children: [(0, Xb.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Xb.jsx)("span", {
                className: "DocsPanelTitle",
                children: Rb("general:docs")
              })
            }), (0, Xb.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Xb.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Cb,
                  minWidth: Cb,
                  maxWidth: Cb
                },
                children: [(0, Xb.jsx)(Hb.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: bb => {
                    jb(bb), Eb(0), Bb(0)
                  }
                }, Wb), (0, Xb.jsx)("div", {
                  className: "DocsNavList",
                  children: Zb ? nb.map((bb => (0, Xb.jsxs)("div", {
                    className: rb()("DocsNavItem", "SearchResult", {
                      Active: bb.doc.id === (null === vb || void 0 === vb ? void 0 : vb.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      VL(bb.doc.id)
                    },
                    children: [(0, Xb.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [bb.doc.title, (0, Xb.jsx)("span", {
                        className: "SearchResultCount",
                        children: bb.matchCount
                      })]
                    }), (0, Xb.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: kb(bb.snippet, ob)
                    })]
                  }, bb.doc.id))) : Vb.d.map((bb => {
                    const Lb = (0, Xb.jsxs)("div", {
                        className: rb()("DocsNavItem", {
                          Active: bb.id === (null === vb || void 0 === vb ? void 0 : vb.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          VL(bb.id)
                        },
                        children: [(0, Xb.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: bb.title
                        }), bb.subsections && bb.id === (null === vb || void 0 === vb ? void 0 : vb.id) && hb && (0, Xb.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Xb.jsx)(ib.b, {
                            name: "angle-down"
                          })
                        }), bb.subsections && (bb.id !== (null === vb || void 0 === vb ? void 0 : vb.id) || !hb) && (0, Xb.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Xb.jsx)(ib.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Qb = sb[bb.id];
                    return (0, Xb.jsxs)(Yb.Fragment, {
                      children: [Qb && (0, Xb.jsx)(lb.f, {
                        tutorial: "docsOverview",
                        step: Qb.tabStep,
                        text: Rb(Qb.tabText),
                        enabled: Jb,
                        placement: "left",
                        waitForClick: !0,
                        children: Lb
                      }), !Qb && Lb, hb && bb.subsections && bb.id === (null === vb || void 0 === vb ? void 0 : vb.id) && bb.subsections.map((bb => (0, Xb.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          HL(bb)
                        },
                        children: bb
                      }, bb)))]
                    }, bb.id)
                  }))
                }), (0, Xb.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Xb.jsx)(ab.d, {
                    tooltipInner: Rb("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Xb.jsx)(fb.e, {
                      className: "DocsSidebarButton",
                      onClick: Pb,
                      children: Rb("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Xb.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: fL
              }), (0, Xb.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Zb && LL > 0 && (0, Xb.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Xb.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Ib + 1, " / ", LL]
                  }), (0, Xb.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      YL(-1)
                    },
                    children: "\u25b2"
                  }), (0, Xb.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      YL(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Xb.jsx)("div", {
                  className: "DocsContent",
                  ref: Mb,
                  dangerouslySetInnerHTML: {
                    __html: bL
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
for (const bb in modules) Object.freeze(modules[bb]);