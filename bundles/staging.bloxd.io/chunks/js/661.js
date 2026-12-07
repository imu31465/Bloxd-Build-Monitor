export const id = 661;
export const ids = [661];
export const modules = {
  56751: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => hx
    });
    var Zx = gx(74),
      Px = gx(6766),
      Ux = gx(2074),
      bx = gx(1352),
      Fx = gx.n(bx),
      fx = gx(1770),
      zx = gx(1429),
      kx = gx(6736),
      sx = gx(6752),
      ax = gx(6761),
      wx = gx(1526);

    function Nx(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    kx.e.registerLanguage("javascript", sx.d), kx.e.registerLanguage("typescript", ax.b);

    function lx(xx, px) {
      const gx = Nx(xx).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${px}" title="${gx}" aria-label="${gx}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ix(xx, px) {
      const gx = [],
        Zx = xx.toLowerCase(),
        Px = px.toLowerCase();
      let Ux = 0;
      for (; Ux < xx.length;) {
        const bx = Zx.indexOf(Px, Ux);
        if (-1 === bx) {
          gx.push(xx.slice(Ux));
          break
        }
        bx > Ux && gx.push(xx.slice(Ux, bx)), gx.push((0, wx.jsx)("mark", {
          className: "DocsHighlight",
          children: xx.slice(bx, bx + px.length)
        }, bx)), Ux = bx + px.length
      }
      return gx
    }
    var cx = gx(1693),
      vx = gx(1662),
      dx = gx(40446),
      Yx = gx(40455);
    const qx = {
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
      hx = (0, Zx.memo)((function(xx) {
        var px, gx, bx, sx, ax, hx, nx;
        let {
          popOutDocs: ox,
          hideDocs: Lx,
          tutorialEnabled: Tx
        } = xx;
        const [Cx, Hx] = (0, Zx.useState)(Px.b[0].id), Bx = (0, Zx.useRef)(null), ex = (0, Zx.useRef)(null), [Xx, yx] = (0, Zx.useState)(""), [Dx, Jx] = (0, Zx.useState)(0), [Qx, Kx] = (0, Zx.useState)(null), [Wx, tx] = (0, Zx.useState)(!1), [Ox, Vx] = (0, Zx.useState)(160), Mx = (0, Zx.useRef)(!1), Gx = (0, Zx.useRef)(null), Sx = (0, dx.n)("docsOverview"), [ux, ix] = (0, Zx.useState)(0), rx = Object.values(qx).some((xx => (null === xx || void 0 === xx ? void 0 : xx.tabStep) === Sx));
        (0, Zx.useEffect)((() => {
          rx && Xx.length > 0 && (yx(""), ix((xx => xx + 1)))
        }), [rx, Xx]);
        const mx = Xx.length > 0,
          Ex = (0, Zx.useMemo)((() => function(xx) {
            if (!xx) return [];
            const px = xx.toLowerCase(),
              gx = [];
            for (const Zx of Px.b) {
              const xx = Zx.content.toLowerCase();
              let Px = 0,
                Ux = -1,
                bx = 0,
                Fx = xx.indexOf(px, bx);
              for (; - 1 !== Fx;) - 1 === Ux && (Ux = Fx), Px++, bx = Fx + px.length, Fx = xx.indexOf(px, bx);
              if (0 === Px) continue;
              const fx = Math.max(0, Ux - 40),
                zx = Math.min(Zx.content.length, Ux + px.length + 40),
                kx = (fx > 0 ? "..." : "") + Zx.content.slice(fx, zx).replace(/\n/g, " ") + (zx < Zx.content.length ? "..." : "");
              gx.push({
                doc: Zx,
                matchCount: Px,
                snippet: kx
              })
            }
            return gx.sort(((xx, px) => px.matchCount - xx.matchCount)), gx
          }(Xx)), [Xx]),
          jx = mx ? null !== (px = null !== (gx = null === (bx = Ex.find((xx => xx.doc.id === Cx))) || void 0 === bx ? void 0 : bx.doc) && void 0 !== gx ? gx : null === (sx = Ex[0]) || void 0 === sx ? void 0 : sx.doc) && void 0 !== px ? px : null : null !== (ax = Px.b.find((xx => xx.id === Cx))) && void 0 !== ax ? ax : Px.b[0],
          {
            t: Rx
          } = (0, zx.D)(),
          Ax = Rx("codeEditor:copySnippet"),
          xp = (0, Zx.useMemo)((() => jx ? function(xx, px, gx, Zx) {
            let Px = px;
            Px = Px.replace(/\r\n/g, "\n");
            const Ux = [];
            Px = Px.replace(/```(\w*)\n([\s\S]*?)```/g, ((xx, px, Zx) => {
              const Px = Ux.length;
              let bx = Nx(Zx);
              try {
                bx = kx.e.highlight(Zx.trimEnd(), {
                  language: px
                }).value
              } catch (Fx) {
                console.warn("Could not highlight documentation code block", Fx)
              }
              return Ux.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${px}"><code>${bx}</code></pre>${lx(gx,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Px}\0`
            })), Px = Px.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((px, Zx, Px) => {
              const bx = Ux.length,
                Fx = 2 === Zx.length ? Px.replace(/^ (.*) $/, "$1") : Px;
              let fx = Nx(Fx);
              try {
                "apiReference" !== xx && "callbacks" !== xx || (fx = kx.e.highlight(Fx.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (zx) {
                console.warn("Could not highlight documentation snippet", zx)
              }
              return Ux.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${fx}</code>${lx(gx,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${bx}\0`
            })), Px = Nx(Px), Px = Px.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Px = Px.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Px = Px.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Px = Px.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Px = Px.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Px = Px.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((xx, px, gx) => gx.startsWith("#") ? `<a class="DocsAnchor" data-id="${gx}">${px}</a>` : `<a href="${gx}" target="_blank" rel="noopener noreferrer">${px}</a>`)), Px = Px.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((xx, px, gx, Zx) => `<table class="DocsTable"><thead><tr>${px.split("|").slice(1,-1).map((xx=>`<th>${xx.trim()}</th>`)).join("")}</tr></thead><tbody>${Zx.trim().split("\n").map((xx=>`<tr>${xx.split("|").slice(1,-1).map((xx=>`<td>${xx.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Px = Px.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((xx, px) => function(xx, px) {
              const gx = "*" === px,
                Zx = [];
              for (const Fx of xx.split("\n")) {
                const xx = Fx.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                xx && Zx.push({
                  indent: xx[1].replace(/\t/g, "  ").length,
                  content: xx[2]
                })
              }
              let Px = "";
              const Ux = [],
                bx = gx ? "ol" : "ul";
              for (const {
                  indent: Fx,
                  content: fx
                }
                of Zx) {
                for (; Ux.length > 0 && Fx < Ux[Ux.length - 1];) Px += `</${bx}></li>`, Ux.pop();
                (0 === Ux.length || Fx > Ux[Ux.length - 1]) && (Ux.length > 0 && (Px = Px.replace(/<\/li>$/, "")), Px += `<${bx} class="DocsList">`, Ux.push(Fx)), Px += `<li class="DocsListItem">${fx}</li>`
              }
              for (; Ux.length > 0;) Px += `</${bx}>`, Ux.pop(), Ux.length > 0 && (Px += "</li>");
              return Px
            }(xx, px))), Px = Px.replace(/\n{2,}/g, "\n<br/>\n");
            for (let bx = 0; bx < Ux.length; bx++) Px = Px.replace(`\0PLACEHOLDER_${bx}\0`, Ux[bx]);
            if (Zx) {
              const xx = Nx(Zx).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                px = new RegExp(xx, "gi");
              Px = Px.replace(/([^<>]+)(?=<|$)/g, (xx => xx.replace(px, (xx => `<mark class="DocsHighlight">${xx}</mark>`))))
            }
            return Px
          }(jx.id, jx.content, Ax, mx ? Xx : void 0) : ""), [jx, Ax, mx, Xx]);
        (0, Zx.useEffect)((() => {
          const xx = ex.current;
          if (!xx) return;
          const px = xx => {
            var px, gx, Zx, Px, Ux;
            const bx = null === (px = (gx = xx.target).closest) || void 0 === px ? void 0 : px.call(gx, ".DocsCopyButton");
            if (!bx) return;
            xx.preventDefault(), xx.stopPropagation();
            const Fx = null !== (Zx = null === (Px = bx.parentElement) || void 0 === Px || null === (Ux = Px.querySelector("code")) || void 0 === Ux ? void 0 : Ux.textContent) && void 0 !== Zx ? Zx : "";
            navigator.clipboard.writeText(Fx.trimEnd()).then((() => {
              bx.classList.add("Copied"), setTimeout((() => {
                bx.classList.remove("Copied")
              }), 1500)
            })).catch((xx => {
              console.warn("Could not copy documentation code", xx)
            }))
          };
          return xx.addEventListener("click", px, !0), () => {
            xx.removeEventListener("click", px, !0)
          }
        }), []);
        const [pp, gp] = (0, Zx.useState)(0);
        (0, Zx.useEffect)((() => {
          if (!mx || !ex.current) return void gp(0);
          const xx = ex.current.querySelectorAll(".DocsHighlight").length;
          gp(xx)
        }), [mx, xp]), (0, Zx.useEffect)((() => {
          if (null === Qx || !ex.current) return;
          Kx(null);
          const xx = ex.current.querySelectorAll(".DocsHighlight");
          if (0 === xx.length) return;
          const px = Math.min(Qx, xx.length - 1);
          Jx(px), xx.forEach((xx => {
            xx.classList.remove("DocsHighlightActive")
          })), xx[px].classList.add("DocsHighlightActive"), xx[px].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Qx, xp]);
        const Zp = (0, Zx.useCallback)((xx => {
            if (!ex.current) return;
            const px = ex.current.querySelectorAll(".DocsHighlight");
            if (0 === px.length) return;
            const gx = (Dx + xx + px.length) % px.length;
            Jx(gx), Kx(gx)
          }), [Dx]),
          Pp = (0, Zx.useCallback)((xx => {
            var px;
            const gx = null === (px = qx[xx]) || void 0 === px ? void 0 : px.tabStep;
            gx && gx === Sx && (0, Yx.f)(gx), xx !== Cx ? (tx(!0), Hx(xx), Jx(0), ex.current && (ex.current.scrollTop = 0), mx && Kx(0)) : tx(!Wx)
          }), [mx, Cx, Wx, Sx]),
          Up = (0, Zx.useCallback)((xx => {
            var px;
            const gx = Array.from((null === (px = ex.current) || void 0 === px ? void 0 : px.querySelectorAll(".DocsH2, .DocsH3")) || []).find((px => {
              var gx;
              return null === (gx = px.textContent) || void 0 === gx ? void 0 : gx.includes(xx)
            }));
            gx && gx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [ex]),
          bp = (0, Zx.useCallback)((xx => {
            var px, gx;
            const Zx = null !== (px = null === (gx = Bx.current) || void 0 === gx ? void 0 : gx.clientWidth) && void 0 !== px ? px : window.innerWidth,
              Px = Math.max(120, Zx - 200);
            return Math.min(Math.max(xx, 120), Px)
          }), []),
          Fp = (0, Zx.useCallback)((() => {
            var xx;
            Mx.current && (Mx.current = !1, null === (xx = Bx.current) || void 0 === xx || xx.classList.remove("DocsSidebarResizing"))
          }), []),
          fp = (0, Zx.useCallback)((xx => {
            var px;
            xx.preventDefault(), Mx.current = !0, null === (px = Bx.current) || void 0 === px || px.classList.add("DocsSidebarResizing")
          }), []);
        (0, Zx.useEffect)((() => {
          const xx = Bx.current,
            px = xx => {
              if (!Mx.current || !Bx.current) return;
              const px = Bx.current.getBoundingClientRect().left;
              Vx(bp(xx.clientX - px))
            };
          return window.addEventListener("mousemove", px), window.addEventListener("mouseup", Fp), () => {
            window.removeEventListener("mousemove", px), window.removeEventListener("mouseup", Fp), null === xx || void 0 === xx || xx.classList.remove("DocsSidebarResizing")
          }
        }), [bp, Fp]);
        const zp = (0, Zx.useCallback)((xx => {
          if (xx) {
            const [px, gx] = xx.slice(1).split("-");
            gx && (Gx.current = {
              docId: px,
              subsection: gx
            }), px && Pp(px)
          }
        }), [Pp]);
        (0, Zx.useEffect)((() => {
          const xx = Gx.current;
          xx && Cx === xx.docId && (setTimeout((() => {
            Up(xx.subsection)
          }), 0), Gx.current = null)
        })), (0, Zx.useEffect)((() => {
          if (!ex.current) return;
          ex.current.querySelectorAll("a.DocsAnchor").forEach((xx => {
            xx.addEventListener("click", (px => {
              px.preventDefault(), zp(xx.dataset.id)
            }))
          }))
        }), [Cx, zp]);
        const kp = Object.values(qx).find((xx => (null === xx || void 0 === xx ? void 0 : xx.pageStep) === Sx));
        return (0, wx.jsx)(dx.j, {
          tutorial: "docsOverview",
          step: null !== (hx = null === kp || void 0 === kp ? void 0 : kp.pageStep) && void 0 !== hx ? hx : "docsPanel",
          text: Rx(null !== (nx = null === kp || void 0 === kp ? void 0 : kp.pageText) && void 0 !== nx ? nx : "codeEditor:tutorialDocsPanel"),
          enabled: Tx,
          placement: "left",
          onPrevious: kp ? void 0 : Lx,
          children: (0, wx.jsxs)("div", {
            className: "DocsPanel",
            ref: Bx,
            children: [(0, wx.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, wx.jsx)("span", {
                className: "DocsPanelTitle",
                children: Rx("general:docs")
              })
            }), (0, wx.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, wx.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Ox,
                  minWidth: Ox,
                  maxWidth: Ox
                },
                children: [(0, wx.jsx)(Ux.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: xx => {
                    yx(xx), Jx(0), Kx(0)
                  }
                }, ux), (0, wx.jsx)("div", {
                  className: "DocsNavList",
                  children: mx ? Ex.map((xx => (0, wx.jsxs)("div", {
                    className: Fx()("DocsNavItem", "SearchResult", {
                      Active: xx.doc.id === (null === jx || void 0 === jx ? void 0 : jx.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      Pp(xx.doc.id)
                    },
                    children: [(0, wx.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [xx.doc.title, (0, wx.jsx)("span", {
                        className: "SearchResultCount",
                        children: xx.matchCount
                      })]
                    }), (0, wx.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Ix(xx.snippet, Xx)
                    })]
                  }, xx.doc.id))) : Px.b.map((xx => {
                    const px = (0, wx.jsxs)("div", {
                        className: Fx()("DocsNavItem", {
                          Active: xx.id === (null === jx || void 0 === jx ? void 0 : jx.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Pp(xx.id)
                        },
                        children: [(0, wx.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: xx.title
                        }), xx.subsections && xx.id === (null === jx || void 0 === jx ? void 0 : jx.id) && Wx && (0, wx.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, wx.jsx)(cx.b, {
                            name: "angle-down"
                          })
                        }), xx.subsections && (xx.id !== (null === jx || void 0 === jx ? void 0 : jx.id) || !Wx) && (0, wx.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, wx.jsx)(cx.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      gx = qx[xx.id];
                    return (0, wx.jsxs)(Zx.Fragment, {
                      children: [gx && (0, wx.jsx)(dx.j, {
                        tutorial: "docsOverview",
                        step: gx.tabStep,
                        text: Rx(gx.tabText),
                        enabled: Tx,
                        placement: "left",
                        waitForClick: !0,
                        children: px
                      }), !gx && px, Wx && xx.subsections && xx.id === (null === jx || void 0 === jx ? void 0 : jx.id) && xx.subsections.map((xx => (0, wx.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Up(xx)
                        },
                        children: xx
                      }, xx)))]
                    }, xx.id)
                  }))
                }), (0, wx.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, wx.jsx)(vx.h, {
                    tooltipInner: Rx("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, wx.jsx)(fx.g, {
                      className: "DocsSidebarButton",
                      onClick: ox,
                      children: Rx("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, wx.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: fp
              }), (0, wx.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [mx && pp > 0 && (0, wx.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, wx.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Dx + 1, " / ", pp]
                  }), (0, wx.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Zp(-1)
                    },
                    children: "\u25b2"
                  }), (0, wx.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Zp(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, wx.jsx)("div", {
                  className: "DocsContent",
                  ref: ex,
                  dangerouslySetInnerHTML: {
                    __html: xp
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
for (const xx in modules) Object.freeze(modules[xx]);