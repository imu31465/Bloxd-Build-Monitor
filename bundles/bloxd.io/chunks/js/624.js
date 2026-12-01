export const id = 624;
export const ids = [624];
export const modules = {
  54853: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => zx
    });
    var rx = Ox(64),
      Kx = Ox(5906),
      hx = Ox(2027),
      cx = Ox(1271),
      Jx = Ox.n(cx),
      tx = Ox(1778),
      Sx = Ox(1360),
      Dx = Ox(5877),
      ox = Ox(5893),
      ix = Ox(5895),
      Xx = Ox(1484);

    function Ix(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Dx.e.registerLanguage("javascript", ox.e), Dx.e.registerLanguage("typescript", ix.d);

    function jx(xx, Hx) {
      const Ox = Ix(xx).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Hx}" title="${Ox}" aria-label="${Ox}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Nx(xx, Hx) {
      const Ox = [],
        rx = xx.toLowerCase(),
        Kx = Hx.toLowerCase();
      let hx = 0;
      for (; hx < xx.length;) {
        const cx = rx.indexOf(Kx, hx);
        if (-1 === cx) {
          Ox.push(xx.slice(hx));
          break
        }
        cx > hx && Ox.push(xx.slice(hx, cx)), Ox.push((0, Xx.jsx)("mark", {
          className: "DocsHighlight",
          children: xx.slice(cx, cx + Hx.length)
        }, cx)), hx = cx + Hx.length
      }
      return Ox
    }
    var Ax = Ox(1641),
      fx = Ox(1672),
      Tx = Ox(39229),
      ax = Ox(39234);
    const Px = {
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
      zx = (0, rx.memo)((function(xx) {
        var Hx, Ox, cx, ox, ix, zx, Wx;
        let {
          popOutDocs: Yx,
          hideDocs: Fx,
          tutorialEnabled: ux
        } = xx;
        const [dx, Gx] = (0, rx.useState)(Kx.c[0].id), bx = (0, rx.useRef)(null), Mx = (0, rx.useRef)(null), [Qx, mx] = (0, rx.useState)(""), [sx, nx] = (0, rx.useState)(0), [lx, ex] = (0, rx.useState)(null), [px, Ex] = (0, rx.useState)(!1), [Rx, Ux] = (0, rx.useState)(160), qx = (0, rx.useRef)(!1), Lx = (0, rx.useRef)(null), Vx = (0, Tx.m)("docsOverview"), [wx, Bx] = (0, rx.useState)(0), Zx = Object.values(Px).some((xx => (null === xx || void 0 === xx ? void 0 : xx.tabStep) === Vx));
        (0, rx.useEffect)((() => {
          Zx && Qx.length > 0 && (mx(""), Bx((xx => xx + 1)))
        }), [Zx, Qx]);
        const gx = Qx.length > 0,
          Cx = (0, rx.useMemo)((() => function(xx) {
            if (!xx) return [];
            const Hx = xx.toLowerCase(),
              Ox = [];
            for (const rx of Kx.c) {
              const xx = rx.content.toLowerCase();
              let Kx = 0,
                hx = -1,
                cx = 0,
                Jx = xx.indexOf(Hx, cx);
              for (; - 1 !== Jx;) - 1 === hx && (hx = Jx), Kx++, cx = Jx + Hx.length, Jx = xx.indexOf(Hx, cx);
              if (0 === Kx) continue;
              const tx = Math.max(0, hx - 40),
                Sx = Math.min(rx.content.length, hx + Hx.length + 40),
                Dx = (tx > 0 ? "..." : "") + rx.content.slice(tx, Sx).replace(/\n/g, " ") + (Sx < rx.content.length ? "..." : "");
              Ox.push({
                doc: rx,
                matchCount: Kx,
                snippet: Dx
              })
            }
            return Ox.sort(((xx, Hx) => Hx.matchCount - xx.matchCount)), Ox
          }(Qx)), [Qx]),
          kx = gx ? null !== (Hx = null !== (Ox = null === (cx = Cx.find((xx => xx.doc.id === dx))) || void 0 === cx ? void 0 : cx.doc) && void 0 !== Ox ? Ox : null === (ox = Cx[0]) || void 0 === ox ? void 0 : ox.doc) && void 0 !== Hx ? Hx : null : null !== (ix = Kx.c.find((xx => xx.id === dx))) && void 0 !== ix ? ix : Kx.c[0],
          {
            t: yx
          } = (0, Sx.D)(),
          vx = yx("codeEditor:copySnippet"),
          xH = (0, rx.useMemo)((() => kx ? function(xx, Hx, Ox, rx) {
            let Kx = Hx;
            Kx = Kx.replace(/\r\n/g, "\n");
            const hx = [];
            Kx = Kx.replace(/```(\w*)\n([\s\S]*?)```/g, ((xx, Hx, rx) => {
              const Kx = hx.length;
              let cx = Ix(rx);
              try {
                cx = Dx.e.highlight(rx.trimEnd(), {
                  language: Hx
                }).value
              } catch (Jx) {
                console.warn("Could not highlight documentation code block", Jx)
              }
              return hx.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Hx}"><code>${cx}</code></pre>${jx(Ox,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Kx}\0`
            })), Kx = Kx.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Hx, rx, Kx) => {
              const cx = hx.length,
                Jx = 2 === rx.length ? Kx.replace(/^ (.*) $/, "$1") : Kx;
              let tx = Ix(Jx);
              try {
                "apiReference" !== xx && "callbacks" !== xx || (tx = Dx.e.highlight(Jx.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Sx) {
                console.warn("Could not highlight documentation snippet", Sx)
              }
              return hx.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${tx}</code>${jx(Ox,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${cx}\0`
            })), Kx = Ix(Kx), Kx = Kx.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Kx = Kx.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Kx = Kx.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Kx = Kx.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Kx = Kx.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Kx = Kx.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((xx, Hx, Ox) => Ox.startsWith("#") ? `<a class="DocsAnchor" data-id="${Ox}">${Hx}</a>` : `<a href="${Ox}" target="_blank" rel="noopener noreferrer">${Hx}</a>`)), Kx = Kx.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((xx, Hx, Ox, rx) => `<table class="DocsTable"><thead><tr>${Hx.split("|").slice(1,-1).map((xx=>`<th>${xx.trim()}</th>`)).join("")}</tr></thead><tbody>${rx.trim().split("\n").map((xx=>`<tr>${xx.split("|").slice(1,-1).map((xx=>`<td>${xx.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Kx = Kx.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((xx, Hx) => function(xx, Hx) {
              const Ox = "*" === Hx,
                rx = [];
              for (const Jx of xx.split("\n")) {
                const xx = Jx.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                xx && rx.push({
                  indent: xx[1].replace(/\t/g, "  ").length,
                  content: xx[2]
                })
              }
              let Kx = "";
              const hx = [],
                cx = Ox ? "ol" : "ul";
              for (const {
                  indent: Jx,
                  content: tx
                }
                of rx) {
                for (; hx.length > 0 && Jx < hx[hx.length - 1];) Kx += `</${cx}></li>`, hx.pop();
                (0 === hx.length || Jx > hx[hx.length - 1]) && (hx.length > 0 && (Kx = Kx.replace(/<\/li>$/, "")), Kx += `<${cx} class="DocsList">`, hx.push(Jx)), Kx += `<li class="DocsListItem">${tx}</li>`
              }
              for (; hx.length > 0;) Kx += `</${cx}>`, hx.pop(), hx.length > 0 && (Kx += "</li>");
              return Kx
            }(xx, Hx))), Kx = Kx.replace(/\n{2,}/g, "\n<br/>\n");
            for (let cx = 0; cx < hx.length; cx++) Kx = Kx.replace(`\0PLACEHOLDER_${cx}\0`, hx[cx]);
            if (rx) {
              const xx = Ix(rx).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Hx = new RegExp(xx, "gi");
              Kx = Kx.replace(/([^<>]+)(?=<|$)/g, (xx => xx.replace(Hx, (xx => `<mark class="DocsHighlight">${xx}</mark>`))))
            }
            return Kx
          }(kx.id, kx.content, vx, gx ? Qx : void 0) : ""), [kx, vx, gx, Qx]);
        (0, rx.useEffect)((() => {
          const xx = Mx.current;
          if (!xx) return;
          const Hx = xx => {
            var Hx, Ox, rx, Kx, hx;
            const cx = null === (Hx = (Ox = xx.target).closest) || void 0 === Hx ? void 0 : Hx.call(Ox, ".DocsCopyButton");
            if (!cx) return;
            xx.preventDefault(), xx.stopPropagation();
            const Jx = null !== (rx = null === (Kx = cx.parentElement) || void 0 === Kx || null === (hx = Kx.querySelector("code")) || void 0 === hx ? void 0 : hx.textContent) && void 0 !== rx ? rx : "";
            navigator.clipboard.writeText(Jx.trimEnd()).then((() => {
              cx.classList.add("Copied"), setTimeout((() => {
                cx.classList.remove("Copied")
              }), 1500)
            })).catch((xx => {
              console.warn("Could not copy documentation code", xx)
            }))
          };
          return xx.addEventListener("click", Hx, !0), () => {
            xx.removeEventListener("click", Hx, !0)
          }
        }), []);
        const [HH, OH] = (0, rx.useState)(0);
        (0, rx.useEffect)((() => {
          if (!gx || !Mx.current) return void OH(0);
          const xx = Mx.current.querySelectorAll(".DocsHighlight").length;
          OH(xx)
        }), [gx, xH]), (0, rx.useEffect)((() => {
          if (null === lx || !Mx.current) return;
          ex(null);
          const xx = Mx.current.querySelectorAll(".DocsHighlight");
          if (0 === xx.length) return;
          const Hx = Math.min(lx, xx.length - 1);
          nx(Hx), xx.forEach((xx => {
            xx.classList.remove("DocsHighlightActive")
          })), xx[Hx].classList.add("DocsHighlightActive"), xx[Hx].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [lx, xH]);
        const rH = (0, rx.useCallback)((xx => {
            if (!Mx.current) return;
            const Hx = Mx.current.querySelectorAll(".DocsHighlight");
            if (0 === Hx.length) return;
            const Ox = (sx + xx + Hx.length) % Hx.length;
            nx(Ox), ex(Ox)
          }), [sx]),
          KH = (0, rx.useCallback)((xx => {
            var Hx;
            const Ox = null === (Hx = Px[xx]) || void 0 === Hx ? void 0 : Hx.tabStep;
            Ox && Ox === Vx && (0, ax.f)(Ox), xx !== dx ? (Ex(!0), Gx(xx), nx(0), Mx.current && (Mx.current.scrollTop = 0), gx && ex(0)) : Ex(!px)
          }), [gx, dx, px, Vx]),
          hH = (0, rx.useCallback)((xx => {
            var Hx;
            const Ox = Array.from((null === (Hx = Mx.current) || void 0 === Hx ? void 0 : Hx.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Hx => {
              var Ox;
              return null === (Ox = Hx.textContent) || void 0 === Ox ? void 0 : Ox.includes(xx)
            }));
            Ox && Ox.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Mx]),
          cH = (0, rx.useCallback)((xx => {
            var Hx, Ox;
            const rx = null !== (Hx = null === (Ox = bx.current) || void 0 === Ox ? void 0 : Ox.clientWidth) && void 0 !== Hx ? Hx : window.innerWidth,
              Kx = Math.max(120, rx - 200);
            return Math.min(Math.max(xx, 120), Kx)
          }), []),
          JH = (0, rx.useCallback)((() => {
            var xx;
            qx.current && (qx.current = !1, null === (xx = bx.current) || void 0 === xx || xx.classList.remove("DocsSidebarResizing"))
          }), []),
          tH = (0, rx.useCallback)((xx => {
            var Hx;
            xx.preventDefault(), qx.current = !0, null === (Hx = bx.current) || void 0 === Hx || Hx.classList.add("DocsSidebarResizing")
          }), []);
        (0, rx.useEffect)((() => {
          const xx = bx.current,
            Hx = xx => {
              if (!qx.current || !bx.current) return;
              const Hx = bx.current.getBoundingClientRect().left;
              Ux(cH(xx.clientX - Hx))
            };
          return window.addEventListener("mousemove", Hx), window.addEventListener("mouseup", JH), () => {
            window.removeEventListener("mousemove", Hx), window.removeEventListener("mouseup", JH), null === xx || void 0 === xx || xx.classList.remove("DocsSidebarResizing")
          }
        }), [cH, JH]);
        const SH = (0, rx.useCallback)((xx => {
          if (xx) {
            const [Hx, Ox] = xx.slice(1).split("-");
            Ox && (Lx.current = {
              docId: Hx,
              subsection: Ox
            }), Hx && KH(Hx)
          }
        }), [KH]);
        (0, rx.useEffect)((() => {
          const xx = Lx.current;
          xx && dx === xx.docId && (setTimeout((() => {
            hH(xx.subsection)
          }), 0), Lx.current = null)
        })), (0, rx.useEffect)((() => {
          if (!Mx.current) return;
          Mx.current.querySelectorAll("a.DocsAnchor").forEach((xx => {
            xx.addEventListener("click", (Hx => {
              Hx.preventDefault(), SH(xx.dataset.id)
            }))
          }))
        }), [dx, SH]);
        const DH = Object.values(Px).find((xx => (null === xx || void 0 === xx ? void 0 : xx.pageStep) === Vx));
        return (0, Xx.jsx)(Tx.i, {
          tutorial: "docsOverview",
          step: null !== (zx = null === DH || void 0 === DH ? void 0 : DH.pageStep) && void 0 !== zx ? zx : "docsPanel",
          text: yx(null !== (Wx = null === DH || void 0 === DH ? void 0 : DH.pageText) && void 0 !== Wx ? Wx : "codeEditor:tutorialDocsPanel"),
          enabled: ux,
          placement: "left",
          onPrevious: DH ? void 0 : Fx,
          children: (0, Xx.jsxs)("div", {
            className: "DocsPanel",
            ref: bx,
            children: [(0, Xx.jsxs)("div", {
              className: "DocsSidebar",
              style: {
                width: Rx,
                minWidth: Rx,
                maxWidth: Rx
              },
              children: [(0, Xx.jsx)(hx.b, {
                className: "DocsSearch",
                placeholderText: "\ud83d\udd0e Search docs...",
                onValueChange: xx => {
                  mx(xx), nx(0), ex(0)
                }
              }, wx), (0, Xx.jsx)("div", {
                className: "DocsNavList",
                children: gx ? Cx.map((xx => (0, Xx.jsxs)("div", {
                  className: Jx()("DocsNavItem", "SearchResult", {
                    Active: xx.doc.id === (null === kx || void 0 === kx ? void 0 : kx.id)
                  }),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    KH(xx.doc.id)
                  },
                  children: [(0, Xx.jsxs)("div", {
                    className: "SearchResultTitle",
                    children: [xx.doc.title, (0, Xx.jsx)("span", {
                      className: "SearchResultCount",
                      children: xx.matchCount
                    })]
                  }), (0, Xx.jsx)("div", {
                    className: "SearchResultSnippet",
                    children: Nx(xx.snippet, Qx)
                  })]
                }, xx.doc.id))) : Kx.c.map((xx => {
                  const Hx = (0, Xx.jsxs)("div", {
                      className: Jx()("DocsNavItem", {
                        Active: xx.id === (null === kx || void 0 === kx ? void 0 : kx.id)
                      }),
                      "data-pad-focusable": !0,
                      onClick: () => {
                        KH(xx.id)
                      },
                      children: [(0, Xx.jsx)("span", {
                        className: "DocsNavItemTitle",
                        children: xx.title
                      }), xx.subsections && xx.id === (null === kx || void 0 === kx ? void 0 : kx.id) && px && (0, Xx.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, Xx.jsx)(Ax.e, {
                          name: "angle-down"
                        })
                      }), xx.subsections && (xx.id !== (null === kx || void 0 === kx ? void 0 : kx.id) || !px) && (0, Xx.jsx)("span", {
                        className: "DocsNavItemSubsectionArrow",
                        children: (0, Xx.jsx)(Ax.e, {
                          name: "angle-up"
                        })
                      })]
                    }),
                    Ox = Px[xx.id];
                  return (0, Xx.jsxs)(rx.Fragment, {
                    children: [Ox && (0, Xx.jsx)(Tx.i, {
                      tutorial: "docsOverview",
                      step: Ox.tabStep,
                      text: yx(Ox.tabText),
                      enabled: ux,
                      placement: "left",
                      waitForClick: !0,
                      children: Hx
                    }), !Ox && Hx, px && xx.subsections && xx.id === (null === kx || void 0 === kx ? void 0 : kx.id) && xx.subsections.map((xx => (0, Xx.jsx)("div", {
                      className: "DocsNavItem DocsSubsection",
                      "data-pad-focusable": !0,
                      onClick: () => {
                        hH(xx)
                      },
                      children: xx
                    }, xx)))]
                  }, xx.id)
                }))
              }), (0, Xx.jsx)("div", {
                className: "DocsSidebarButtonContainer",
                children: (0, Xx.jsx)(fx.e, {
                  tooltipInner: yx("codeEditor:popOutDocsTooltip"),
                  placement: "top",
                  children: (0, Xx.jsx)(tx.g, {
                    className: "DocsSidebarButton",
                    onClick: Yx,
                    children: yx("codeEditor:popOutDocs")
                  })
                })
              })]
            }), (0, Xx.jsx)("div", {
              className: "DocsSidebarResizeHandle",
              onMouseDown: tH
            }), (0, Xx.jsxs)("div", {
              className: "DocsContentWrapper",
              children: [gx && HH > 0 && (0, Xx.jsxs)("div", {
                className: "DocsMatchNav",
                children: [(0, Xx.jsxs)("span", {
                  className: "DocsMatchNavLabel",
                  children: [sx + 1, " / ", HH]
                }), (0, Xx.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    rH(-1)
                  },
                  children: "\u25b2"
                }), (0, Xx.jsx)("button", {
                  className: "DocsMatchNavButton",
                  onClick: () => {
                    rH(1)
                  },
                  children: "\u25bc"
                })]
              }), (0, Xx.jsx)("div", {
                className: "DocsContent",
                ref: Mx,
                dangerouslySetInnerHTML: {
                  __html: xH
                }
              })]
            })]
          })
        })
      }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);