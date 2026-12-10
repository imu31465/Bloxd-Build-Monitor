export const id = 329;
export const ids = [329];
export const modules = {
  53389: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => lr
    });
    var mr = or(68),
      xr = or(6925),
      Vr = or(2016),
      Zr = or(1247),
      dr = or.n(Zr),
      Rr = or(1733),
      gr = or(1329),
      Xr = or(6901),
      nr = or(6916),
      Sr = or(6920),
      Er = or(1425);

    function Br(rr) {
      return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Xr.c.registerLanguage("javascript", nr.b), Xr.c.registerLanguage("typescript", Sr.c);

    function Nr(rr, Wr) {
      const or = Br(rr).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Wr}" title="${or}" aria-label="${or}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ur(rr, Wr) {
      const or = [],
        mr = rr.toLowerCase(),
        xr = Wr.toLowerCase();
      let Vr = 0;
      for (; Vr < rr.length;) {
        const Zr = mr.indexOf(xr, Vr);
        if (-1 === Zr) {
          or.push(rr.slice(Vr));
          break
        }
        Zr > Vr && or.push(rr.slice(Vr, Zr)), or.push((0, Er.jsx)("mark", {
          className: "DocsHighlight",
          children: rr.slice(Zr, Zr + Wr.length)
        }, Zr)), Vr = Zr + Wr.length
      }
      return or
    }
    var zr = or(1644),
      Dr = or(1618),
      pr = or(40720),
      Kr = or(40722);
    const Lr = {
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
      lr = (0, mr.memo)((function(rr) {
        var Wr, or, Zr, nr, Sr, lr, Qr;
        let {
          popOutDocs: Fr,
          hideDocs: ar,
          tutorialEnabled: Cr
        } = rr;
        const [Ar, fr] = (0, mr.useState)(xr.c[0].id), wr = (0, mr.useRef)(null), Or = (0, mr.useRef)(null), [kr, hr] = (0, mr.useState)(""), [cr, br] = (0, mr.useState)(0), [Gr, tr] = (0, mr.useState)(null), [er, Ir] = (0, mr.useState)(!1), [vr, Mr] = (0, mr.useState)(160), Jr = (0, mr.useRef)(!1), qr = (0, mr.useRef)(null), Hr = (0, pr.j)("docsOverview"), [ur, Tr] = (0, mr.useState)(0), Yr = Object.values(Lr).some((rr => (null === rr || void 0 === rr ? void 0 : rr.tabStep) === Hr));
        (0, mr.useEffect)((() => {
          Yr && kr.length > 0 && (hr(""), Tr((rr => rr + 1)))
        }), [Yr, kr]);
        const sr = kr.length > 0,
          yr = (0, mr.useMemo)((() => function(rr) {
            if (!rr) return [];
            const Wr = rr.toLowerCase(),
              or = [];
            for (const mr of xr.c) {
              const rr = mr.content.toLowerCase();
              let xr = 0,
                Vr = -1,
                Zr = 0,
                dr = rr.indexOf(Wr, Zr);
              for (; - 1 !== dr;) - 1 === Vr && (Vr = dr), xr++, Zr = dr + Wr.length, dr = rr.indexOf(Wr, Zr);
              if (0 === xr) continue;
              const Rr = Math.max(0, Vr - 40),
                gr = Math.min(mr.content.length, Vr + Wr.length + 40),
                Xr = (Rr > 0 ? "..." : "") + mr.content.slice(Rr, gr).replace(/\n/g, " ") + (gr < mr.content.length ? "..." : "");
              or.push({
                doc: mr,
                matchCount: xr,
                snippet: Xr
              })
            }
            return or.sort(((rr, Wr) => Wr.matchCount - rr.matchCount)), or
          }(kr)), [kr]),
          ir = sr ? null !== (Wr = null !== (or = null === (Zr = yr.find((rr => rr.doc.id === Ar))) || void 0 === Zr ? void 0 : Zr.doc) && void 0 !== or ? or : null === (nr = yr[0]) || void 0 === nr ? void 0 : nr.doc) && void 0 !== Wr ? Wr : null : null !== (Sr = xr.c.find((rr => rr.id === Ar))) && void 0 !== Sr ? Sr : xr.c[0],
          {
            t: Pr
          } = (0, gr.v)(),
          jr = Pr("codeEditor:copySnippet"),
          rW = (0, mr.useMemo)((() => ir ? function(rr, Wr, or, mr) {
            let xr = Wr;
            xr = xr.replace(/\r\n/g, "\n");
            const Vr = [];
            xr = xr.replace(/```(\w*)\n([\s\S]*?)```/g, ((rr, Wr, mr) => {
              const xr = Vr.length;
              let Zr = Br(mr);
              try {
                Zr = Xr.c.highlight(mr.trimEnd(), {
                  language: Wr
                }).value
              } catch (dr) {
                console.warn("Could not highlight documentation code block", dr)
              }
              return Vr.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Wr}"><code>${Zr}</code></pre>${Nr(or,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${xr}\0`
            })), xr = xr.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Wr, mr, xr) => {
              const Zr = Vr.length,
                dr = 2 === mr.length ? xr.replace(/^ (.*) $/, "$1") : xr;
              let Rr = Br(dr);
              try {
                "apiReference" !== rr && "callbacks" !== rr || (Rr = Xr.c.highlight(dr.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (gr) {
                console.warn("Could not highlight documentation snippet", gr)
              }
              return Vr.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Rr}</code>${Nr(or,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Zr}\0`
            })), xr = Br(xr), xr = xr.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), xr = xr.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), xr = xr.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), xr = xr.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), xr = xr.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), xr = xr.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((rr, Wr, or) => or.startsWith("#") ? `<a class="DocsAnchor" data-id="${or}">${Wr}</a>` : `<a href="${or}" target="_blank" rel="noopener noreferrer">${Wr}</a>`)), xr = xr.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((rr, Wr, or, mr) => `<table class="DocsTable"><thead><tr>${Wr.split("|").slice(1,-1).map((rr=>`<th>${rr.trim()}</th>`)).join("")}</tr></thead><tbody>${mr.trim().split("\n").map((rr=>`<tr>${rr.split("|").slice(1,-1).map((rr=>`<td>${rr.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), xr = xr.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((rr, Wr) => function(rr, Wr) {
              const or = "*" === Wr,
                mr = [];
              for (const dr of rr.split("\n")) {
                const rr = dr.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                rr && mr.push({
                  indent: rr[1].replace(/\t/g, "  ").length,
                  content: rr[2]
                })
              }
              let xr = "";
              const Vr = [],
                Zr = or ? "ol" : "ul";
              for (const {
                  indent: dr,
                  content: Rr
                }
                of mr) {
                for (; Vr.length > 0 && dr < Vr[Vr.length - 1];) xr += `</${Zr}></li>`, Vr.pop();
                (0 === Vr.length || dr > Vr[Vr.length - 1]) && (Vr.length > 0 && (xr = xr.replace(/<\/li>$/, "")), xr += `<${Zr} class="DocsList">`, Vr.push(dr)), xr += `<li class="DocsListItem">${Rr}</li>`
              }
              for (; Vr.length > 0;) xr += `</${Zr}>`, Vr.pop(), Vr.length > 0 && (xr += "</li>");
              return xr
            }(rr, Wr))), xr = xr.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Zr = 0; Zr < Vr.length; Zr++) xr = xr.replace(`\0PLACEHOLDER_${Zr}\0`, Vr[Zr]);
            if (mr) {
              const rr = Br(mr).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Wr = new RegExp(rr, "gi");
              xr = xr.replace(/([^<>]+)(?=<|$)/g, (rr => rr.replace(Wr, (rr => `<mark class="DocsHighlight">${rr}</mark>`))))
            }
            return xr
          }(ir.id, ir.content, jr, sr ? kr : void 0) : ""), [ir, jr, sr, kr]);
        (0, mr.useEffect)((() => {
          const rr = Or.current;
          if (!rr) return;
          const Wr = rr => {
            var Wr, or, mr, xr, Vr;
            const Zr = null === (Wr = (or = rr.target).closest) || void 0 === Wr ? void 0 : Wr.call(or, ".DocsCopyButton");
            if (!Zr) return;
            rr.preventDefault(), rr.stopPropagation();
            const dr = null !== (mr = null === (xr = Zr.parentElement) || void 0 === xr || null === (Vr = xr.querySelector("code")) || void 0 === Vr ? void 0 : Vr.textContent) && void 0 !== mr ? mr : "";
            navigator.clipboard.writeText(dr.trimEnd()).then((() => {
              Zr.classList.add("Copied"), setTimeout((() => {
                Zr.classList.remove("Copied")
              }), 1500)
            })).catch((rr => {
              console.warn("Could not copy documentation code", rr)
            }))
          };
          return rr.addEventListener("click", Wr, !0), () => {
            rr.removeEventListener("click", Wr, !0)
          }
        }), []);
        const [WW, oW] = (0, mr.useState)(0);
        (0, mr.useEffect)((() => {
          if (!sr || !Or.current) return void oW(0);
          const rr = Or.current.querySelectorAll(".DocsHighlight").length;
          oW(rr)
        }), [sr, rW]), (0, mr.useEffect)((() => {
          if (null === Gr || !Or.current) return;
          tr(null);
          const rr = Or.current.querySelectorAll(".DocsHighlight");
          if (0 === rr.length) return;
          const Wr = Math.min(Gr, rr.length - 1);
          br(Wr), rr.forEach((rr => {
            rr.classList.remove("DocsHighlightActive")
          })), rr[Wr].classList.add("DocsHighlightActive"), rr[Wr].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Gr, rW]);
        const mW = (0, mr.useCallback)((rr => {
            if (!Or.current) return;
            const Wr = Or.current.querySelectorAll(".DocsHighlight");
            if (0 === Wr.length) return;
            const or = (cr + rr + Wr.length) % Wr.length;
            br(or), tr(or)
          }), [cr]),
          xW = (0, mr.useCallback)((rr => {
            var Wr;
            const or = null === (Wr = Lr[rr]) || void 0 === Wr ? void 0 : Wr.tabStep;
            or && or === Hr && (0, Kr.g)(or), rr !== Ar ? (Ir(!0), fr(rr), br(0), Or.current && (Or.current.scrollTop = 0), sr && tr(0)) : Ir(!er)
          }), [sr, Ar, er, Hr]),
          VW = (0, mr.useCallback)((rr => {
            var Wr;
            const or = Array.from((null === (Wr = Or.current) || void 0 === Wr ? void 0 : Wr.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Wr => {
              var or;
              return null === (or = Wr.textContent) || void 0 === or ? void 0 : or.includes(rr)
            }));
            or && or.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Or]),
          ZW = (0, mr.useCallback)((rr => {
            var Wr, or;
            const mr = null !== (Wr = null === (or = wr.current) || void 0 === or ? void 0 : or.clientWidth) && void 0 !== Wr ? Wr : window.innerWidth,
              xr = Math.max(120, mr - 200);
            return Math.min(Math.max(rr, 120), xr)
          }), []),
          dW = (0, mr.useCallback)((() => {
            var rr;
            Jr.current && (Jr.current = !1, null === (rr = wr.current) || void 0 === rr || rr.classList.remove("DocsSidebarResizing"))
          }), []),
          RW = (0, mr.useCallback)((rr => {
            var Wr;
            rr.preventDefault(), Jr.current = !0, null === (Wr = wr.current) || void 0 === Wr || Wr.classList.add("DocsSidebarResizing")
          }), []);
        (0, mr.useEffect)((() => {
          const rr = wr.current,
            Wr = rr => {
              if (!Jr.current || !wr.current) return;
              const Wr = wr.current.getBoundingClientRect().left;
              Mr(ZW(rr.clientX - Wr))
            };
          return window.addEventListener("mousemove", Wr), window.addEventListener("mouseup", dW), () => {
            window.removeEventListener("mousemove", Wr), window.removeEventListener("mouseup", dW), null === rr || void 0 === rr || rr.classList.remove("DocsSidebarResizing")
          }
        }), [ZW, dW]);
        const gW = (0, mr.useCallback)((rr => {
          if (rr) {
            const [Wr, or] = rr.slice(1).split("-");
            or && (qr.current = {
              docId: Wr,
              subsection: or
            }), Wr && xW(Wr)
          }
        }), [xW]);
        (0, mr.useEffect)((() => {
          const rr = qr.current;
          rr && Ar === rr.docId && (setTimeout((() => {
            VW(rr.subsection)
          }), 0), qr.current = null)
        })), (0, mr.useEffect)((() => {
          if (!Or.current) return;
          Or.current.querySelectorAll("a.DocsAnchor").forEach((rr => {
            rr.addEventListener("click", (Wr => {
              Wr.preventDefault(), gW(rr.dataset.id)
            }))
          }))
        }), [Ar, gW]);
        const XW = Object.values(Lr).find((rr => (null === rr || void 0 === rr ? void 0 : rr.pageStep) === Hr));
        return (0, Er.jsx)(pr.g, {
          tutorial: "docsOverview",
          step: null !== (lr = null === XW || void 0 === XW ? void 0 : XW.pageStep) && void 0 !== lr ? lr : "docsPanel",
          text: Pr(null !== (Qr = null === XW || void 0 === XW ? void 0 : XW.pageText) && void 0 !== Qr ? Qr : "codeEditor:tutorialDocsPanel"),
          enabled: Cr,
          placement: "left",
          onPrevious: XW ? void 0 : ar,
          children: (0, Er.jsxs)("div", {
            className: "DocsPanel",
            ref: wr,
            children: [(0, Er.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Er.jsx)("span", {
                className: "DocsPanelTitle",
                children: Pr("general:docs")
              })
            }), (0, Er.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Er.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: vr,
                  minWidth: vr,
                  maxWidth: vr
                },
                children: [(0, Er.jsx)(Vr.e, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: rr => {
                    hr(rr), br(0), tr(0)
                  }
                }, ur), (0, Er.jsx)("div", {
                  className: "DocsNavList",
                  children: sr ? yr.map((rr => (0, Er.jsxs)("div", {
                    className: dr()("DocsNavItem", "SearchResult", {
                      Active: rr.doc.id === (null === ir || void 0 === ir ? void 0 : ir.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      xW(rr.doc.id)
                    },
                    children: [(0, Er.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [rr.doc.title, (0, Er.jsx)("span", {
                        className: "SearchResultCount",
                        children: rr.matchCount
                      })]
                    }), (0, Er.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Ur(rr.snippet, kr)
                    })]
                  }, rr.doc.id))) : xr.c.map((rr => {
                    const Wr = (0, Er.jsxs)("div", {
                        className: dr()("DocsNavItem", {
                          Active: rr.id === (null === ir || void 0 === ir ? void 0 : ir.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          xW(rr.id)
                        },
                        children: [(0, Er.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: rr.title
                        }), rr.subsections && rr.id === (null === ir || void 0 === ir ? void 0 : ir.id) && er && (0, Er.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Er.jsx)(zr.e, {
                            name: "angle-down"
                          })
                        }), rr.subsections && (rr.id !== (null === ir || void 0 === ir ? void 0 : ir.id) || !er) && (0, Er.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Er.jsx)(zr.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      or = Lr[rr.id];
                    return (0, Er.jsxs)(mr.Fragment, {
                      children: [or && (0, Er.jsx)(pr.g, {
                        tutorial: "docsOverview",
                        step: or.tabStep,
                        text: Pr(or.tabText),
                        enabled: Cr,
                        placement: "left",
                        waitForClick: !0,
                        children: Wr
                      }), !or && Wr, er && rr.subsections && rr.id === (null === ir || void 0 === ir ? void 0 : ir.id) && rr.subsections.map((rr => (0, Er.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          VW(rr)
                        },
                        children: rr
                      }, rr)))]
                    }, rr.id)
                  }))
                }), (0, Er.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Er.jsx)(Dr.e, {
                    tooltipInner: Pr("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Er.jsx)(Rr.e, {
                      className: "DocsSidebarButton",
                      onClick: Fr,
                      children: Pr("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Er.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: RW
              }), (0, Er.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [sr && WW > 0 && (0, Er.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Er.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [cr + 1, " / ", WW]
                  }), (0, Er.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      mW(-1)
                    },
                    children: "\u25b2"
                  }), (0, Er.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      mW(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Er.jsx)("div", {
                  className: "DocsContent",
                  ref: Or,
                  dangerouslySetInnerHTML: {
                    __html: rW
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
for (const rr in modules) Object.freeze(modules[rr]);