export const id = 334;
export const ids = [334];
export const modules = {
  53578: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Rx
    });
    var Kx = Hx(76),
      rx = Hx(7103),
      vx = Hx(2105),
      Bx = Hx(1311),
      ox = Hx.n(Bx),
      fx = Hx(1772),
      cx = Hx(1391),
      Tx = Hx(7080),
      px = Hx(7092),
      hx = Hx(7098),
      Px = Hx(1482);

    function Zx(xx) {
      return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Tx.d.registerLanguage("javascript", px.c), Tx.d.registerLanguage("typescript", hx.e);

    function jx(xx, Ex) {
      const Hx = Zx(xx).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Ex}" title="${Hx}" aria-label="${Hx}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Yx(xx, Ex) {
      const Hx = [],
        Kx = xx.toLowerCase(),
        rx = Ex.toLowerCase();
      let vx = 0;
      for (; vx < xx.length;) {
        const Bx = Kx.indexOf(rx, vx);
        if (-1 === Bx) {
          Hx.push(xx.slice(vx));
          break
        }
        Bx > vx && Hx.push(xx.slice(vx, Bx)), Hx.push((0, Px.jsx)("mark", {
          className: "DocsHighlight",
          children: xx.slice(Bx, Bx + Ex.length)
        }, Bx)), vx = Bx + Ex.length
      }
      return Hx
    }
    var Sx = Hx(1700),
      dx = Hx(1670),
      Gx = Hx(37310),
      ux = Hx(37319);
    const ax = {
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
      Rx = (0, Kx.memo)((function(xx) {
        var Ex, Hx, Bx, px, hx, Rx, tx;
        let {
          popOutDocs: Ax,
          hideDocs: bx,
          tutorialEnabled: Qx
        } = xx;
        const [nx, wx] = (0, Kx.useState)(rx.e[0].id), Dx = (0, Kx.useRef)(null), Fx = (0, Kx.useRef)(null), [Xx, qx] = (0, Kx.useState)(""), [gx, Vx] = (0, Kx.useState)(0), [Ix, lx] = (0, Kx.useState)(null), [yx, Ux] = (0, Kx.useState)(!1), [kx, Mx] = (0, Kx.useState)(160), Jx = (0, Kx.useRef)(!1), ex = (0, Kx.useRef)(null), mx = (0, Gx.l)("docsOverview"), [Lx, Ox] = (0, Kx.useState)(0), Wx = Object.values(ax).some((xx => (null === xx || void 0 === xx ? void 0 : xx.tabStep) === mx));
        (0, Kx.useEffect)((() => {
          Wx && Xx.length > 0 && (qx(""), Ox((xx => xx + 1)))
        }), [Wx, Xx]);
        const ix = Xx.length > 0,
          zx = (0, Kx.useMemo)((() => function(xx) {
            if (!xx) return [];
            const Ex = xx.toLowerCase(),
              Hx = [];
            for (const Kx of rx.e) {
              const xx = Kx.content.toLowerCase();
              let rx = 0,
                vx = -1,
                Bx = 0,
                ox = xx.indexOf(Ex, Bx);
              for (; - 1 !== ox;) - 1 === vx && (vx = ox), rx++, Bx = ox + Ex.length, ox = xx.indexOf(Ex, Bx);
              if (0 === rx) continue;
              const fx = Math.max(0, vx - 40),
                cx = Math.min(Kx.content.length, vx + Ex.length + 40),
                Tx = (fx > 0 ? "..." : "") + Kx.content.slice(fx, cx).replace(/\n/g, " ") + (cx < Kx.content.length ? "..." : "");
              Hx.push({
                doc: Kx,
                matchCount: rx,
                snippet: Tx
              })
            }
            return Hx.sort(((xx, Ex) => Ex.matchCount - xx.matchCount)), Hx
          }(Xx)), [Xx]),
          Nx = ix ? null !== (Ex = null !== (Hx = null === (Bx = zx.find((xx => xx.doc.id === nx))) || void 0 === Bx ? void 0 : Bx.doc) && void 0 !== Hx ? Hx : null === (px = zx[0]) || void 0 === px ? void 0 : px.doc) && void 0 !== Ex ? Ex : null : null !== (hx = rx.e.find((xx => xx.id === nx))) && void 0 !== hx ? hx : rx.e[0],
          {
            t: Cx
          } = (0, cx.J)(),
          sx = Cx("codeEditor:copySnippet"),
          xE = (0, Kx.useMemo)((() => Nx ? function(xx, Ex, Hx, Kx) {
            let rx = Ex;
            rx = rx.replace(/\r\n/g, "\n");
            const vx = [];
            rx = rx.replace(/```(\w*)\n([\s\S]*?)```/g, ((xx, Ex, Kx) => {
              const rx = vx.length;
              let Bx = Zx(Kx);
              try {
                Bx = Tx.d.highlight(Kx.trimEnd(), {
                  language: Ex
                }).value
              } catch (ox) {
                console.warn("Could not highlight documentation code block", ox)
              }
              return vx.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Ex}"><code>${Bx}</code></pre>${jx(Hx,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${rx}\0`
            })), rx = rx.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Ex, Kx, rx) => {
              const Bx = vx.length,
                ox = 2 === Kx.length ? rx.replace(/^ (.*) $/, "$1") : rx;
              let fx = Zx(ox);
              try {
                "apiReference" !== xx && "callbacks" !== xx || (fx = Tx.d.highlight(ox.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (cx) {
                console.warn("Could not highlight documentation snippet", cx)
              }
              return vx.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${fx}</code>${jx(Hx,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Bx}\0`
            })), rx = Zx(rx), rx = rx.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), rx = rx.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), rx = rx.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), rx = rx.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), rx = rx.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), rx = rx.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((xx, Ex, Hx) => Hx.startsWith("#") ? `<a class="DocsAnchor" data-id="${Hx}">${Ex}</a>` : `<a href="${Hx}" target="_blank" rel="noopener noreferrer">${Ex}</a>`)), rx = rx.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((xx, Ex, Hx, Kx) => `<table class="DocsTable"><thead><tr>${Ex.split("|").slice(1,-1).map((xx=>`<th>${xx.trim()}</th>`)).join("")}</tr></thead><tbody>${Kx.trim().split("\n").map((xx=>`<tr>${xx.split("|").slice(1,-1).map((xx=>`<td>${xx.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), rx = rx.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((xx, Ex) => function(xx, Ex) {
              const Hx = "*" === Ex,
                Kx = [];
              for (const ox of xx.split("\n")) {
                const xx = ox.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                xx && Kx.push({
                  indent: xx[1].replace(/\t/g, "  ").length,
                  content: xx[2]
                })
              }
              let rx = "";
              const vx = [],
                Bx = Hx ? "ol" : "ul";
              for (const {
                  indent: ox,
                  content: fx
                }
                of Kx) {
                for (; vx.length > 0 && ox < vx[vx.length - 1];) rx += `</${Bx}></li>`, vx.pop();
                (0 === vx.length || ox > vx[vx.length - 1]) && (vx.length > 0 && (rx = rx.replace(/<\/li>$/, "")), rx += `<${Bx} class="DocsList">`, vx.push(ox)), rx += `<li class="DocsListItem">${fx}</li>`
              }
              for (; vx.length > 0;) rx += `</${Bx}>`, vx.pop(), vx.length > 0 && (rx += "</li>");
              return rx
            }(xx, Ex))), rx = rx.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Bx = 0; Bx < vx.length; Bx++) rx = rx.replace(`\0PLACEHOLDER_${Bx}\0`, vx[Bx]);
            if (Kx) {
              const xx = Zx(Kx).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Ex = new RegExp(xx, "gi");
              rx = rx.replace(/([^<>]+)(?=<|$)/g, (xx => xx.replace(Ex, (xx => `<mark class="DocsHighlight">${xx}</mark>`))))
            }
            return rx
          }(Nx.id, Nx.content, sx, ix ? Xx : void 0) : ""), [Nx, sx, ix, Xx]);
        (0, Kx.useEffect)((() => {
          const xx = Fx.current;
          if (!xx) return;
          const Ex = xx => {
            var Ex, Hx, Kx, rx, vx;
            const Bx = null === (Ex = (Hx = xx.target).closest) || void 0 === Ex ? void 0 : Ex.call(Hx, ".DocsCopyButton");
            if (!Bx) return;
            xx.preventDefault(), xx.stopPropagation();
            const ox = null !== (Kx = null === (rx = Bx.parentElement) || void 0 === rx || null === (vx = rx.querySelector("code")) || void 0 === vx ? void 0 : vx.textContent) && void 0 !== Kx ? Kx : "";
            navigator.clipboard.writeText(ox.trimEnd()).then((() => {
              Bx.classList.add("Copied"), setTimeout((() => {
                Bx.classList.remove("Copied")
              }), 1500)
            })).catch((xx => {
              console.warn("Could not copy documentation code", xx)
            }))
          };
          return xx.addEventListener("click", Ex, !0), () => {
            xx.removeEventListener("click", Ex, !0)
          }
        }), []);
        const [EE, HE] = (0, Kx.useState)(0);
        (0, Kx.useEffect)((() => {
          if (!ix || !Fx.current) return void HE(0);
          const xx = Fx.current.querySelectorAll(".DocsHighlight").length;
          HE(xx)
        }), [ix, xE]), (0, Kx.useEffect)((() => {
          if (null === Ix || !Fx.current) return;
          lx(null);
          const xx = Fx.current.querySelectorAll(".DocsHighlight");
          if (0 === xx.length) return;
          const Ex = Math.min(Ix, xx.length - 1);
          Vx(Ex), xx.forEach((xx => {
            xx.classList.remove("DocsHighlightActive")
          })), xx[Ex].classList.add("DocsHighlightActive"), xx[Ex].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ix, xE]);
        const KE = (0, Kx.useCallback)((xx => {
            if (!Fx.current) return;
            const Ex = Fx.current.querySelectorAll(".DocsHighlight");
            if (0 === Ex.length) return;
            const Hx = (gx + xx + Ex.length) % Ex.length;
            Vx(Hx), lx(Hx)
          }), [gx]),
          rE = (0, Kx.useCallback)((xx => {
            var Ex;
            const Hx = null === (Ex = ax[xx]) || void 0 === Ex ? void 0 : Ex.tabStep;
            Hx && Hx === mx && (0, ux.e)(Hx), xx !== nx ? (Ux(!0), wx(xx), Vx(0), Fx.current && (Fx.current.scrollTop = 0), ix && lx(0)) : Ux(!yx)
          }), [ix, nx, yx, mx]),
          vE = (0, Kx.useCallback)((xx => {
            var Ex;
            const Hx = Array.from((null === (Ex = Fx.current) || void 0 === Ex ? void 0 : Ex.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Ex => {
              var Hx;
              return null === (Hx = Ex.textContent) || void 0 === Hx ? void 0 : Hx.includes(xx)
            }));
            Hx && Hx.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Fx]),
          BE = (0, Kx.useCallback)((xx => {
            var Ex, Hx;
            const Kx = null !== (Ex = null === (Hx = Dx.current) || void 0 === Hx ? void 0 : Hx.clientWidth) && void 0 !== Ex ? Ex : window.innerWidth,
              rx = Math.max(120, Kx - 200);
            return Math.min(Math.max(xx, 120), rx)
          }), []),
          oE = (0, Kx.useCallback)((() => {
            var xx;
            Jx.current && (Jx.current = !1, null === (xx = Dx.current) || void 0 === xx || xx.classList.remove("DocsSidebarResizing"))
          }), []),
          fE = (0, Kx.useCallback)((xx => {
            var Ex;
            xx.preventDefault(), Jx.current = !0, null === (Ex = Dx.current) || void 0 === Ex || Ex.classList.add("DocsSidebarResizing")
          }), []);
        (0, Kx.useEffect)((() => {
          const xx = Dx.current,
            Ex = xx => {
              if (!Jx.current || !Dx.current) return;
              const Ex = Dx.current.getBoundingClientRect().left;
              Mx(BE(xx.clientX - Ex))
            };
          return window.addEventListener("mousemove", Ex), window.addEventListener("mouseup", oE), () => {
            window.removeEventListener("mousemove", Ex), window.removeEventListener("mouseup", oE), null === xx || void 0 === xx || xx.classList.remove("DocsSidebarResizing")
          }
        }), [BE, oE]);
        const cE = (0, Kx.useCallback)((xx => {
          if (xx) {
            const [Ex, Hx] = xx.slice(1).split("-");
            Hx && (ex.current = {
              docId: Ex,
              subsection: Hx
            }), Ex && rE(Ex)
          }
        }), [rE]);
        (0, Kx.useEffect)((() => {
          const xx = ex.current;
          xx && nx === xx.docId && (setTimeout((() => {
            vE(xx.subsection)
          }), 0), ex.current = null)
        })), (0, Kx.useEffect)((() => {
          if (!Fx.current) return;
          Fx.current.querySelectorAll("a.DocsAnchor").forEach((xx => {
            xx.addEventListener("click", (Ex => {
              Ex.preventDefault(), cE(xx.dataset.id)
            }))
          }))
        }), [nx, cE]);
        const TE = Object.values(ax).find((xx => (null === xx || void 0 === xx ? void 0 : xx.pageStep) === mx));
        return (0, Px.jsx)(Gx.j, {
          tutorial: "docsOverview",
          step: null !== (Rx = null === TE || void 0 === TE ? void 0 : TE.pageStep) && void 0 !== Rx ? Rx : "docsPanel",
          text: Cx(null !== (tx = null === TE || void 0 === TE ? void 0 : TE.pageText) && void 0 !== tx ? tx : "codeEditor:tutorialDocsPanel"),
          enabled: Qx,
          placement: "left",
          onPrevious: TE ? void 0 : bx,
          children: (0, Px.jsxs)("div", {
            className: "DocsPanel",
            ref: Dx,
            children: [(0, Px.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Px.jsx)("span", {
                className: "DocsPanelTitle",
                children: Cx("general:docs")
              })
            }), (0, Px.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Px.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: kx,
                  minWidth: kx,
                  maxWidth: kx
                },
                children: [(0, Px.jsx)(vx.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: xx => {
                    qx(xx), Vx(0), lx(0)
                  }
                }, Lx), (0, Px.jsx)("div", {
                  className: "DocsNavList",
                  children: ix ? zx.map((xx => (0, Px.jsxs)("div", {
                    className: ox()("DocsNavItem", "SearchResult", {
                      Active: xx.doc.id === (null === Nx || void 0 === Nx ? void 0 : Nx.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      rE(xx.doc.id)
                    },
                    children: [(0, Px.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [xx.doc.title, (0, Px.jsx)("span", {
                        className: "SearchResultCount",
                        children: xx.matchCount
                      })]
                    }), (0, Px.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Yx(xx.snippet, Xx)
                    })]
                  }, xx.doc.id))) : rx.e.map((xx => {
                    const Ex = (0, Px.jsxs)("div", {
                        className: ox()("DocsNavItem", {
                          Active: xx.id === (null === Nx || void 0 === Nx ? void 0 : Nx.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          rE(xx.id)
                        },
                        children: [(0, Px.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: xx.title
                        }), xx.subsections && xx.id === (null === Nx || void 0 === Nx ? void 0 : Nx.id) && yx && (0, Px.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Px.jsx)(Sx.c, {
                            name: "angle-down"
                          })
                        }), xx.subsections && (xx.id !== (null === Nx || void 0 === Nx ? void 0 : Nx.id) || !yx) && (0, Px.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Px.jsx)(Sx.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Hx = ax[xx.id];
                    return (0, Px.jsxs)(Kx.Fragment, {
                      children: [Hx && (0, Px.jsx)(Gx.j, {
                        tutorial: "docsOverview",
                        step: Hx.tabStep,
                        text: Cx(Hx.tabText),
                        enabled: Qx,
                        placement: "left",
                        waitForClick: !0,
                        children: Ex
                      }), !Hx && Ex, yx && xx.subsections && xx.id === (null === Nx || void 0 === Nx ? void 0 : Nx.id) && xx.subsections.map((xx => (0, Px.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vE(xx)
                        },
                        children: xx
                      }, xx)))]
                    }, xx.id)
                  }))
                }), (0, Px.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Px.jsx)(dx.g, {
                    tooltipInner: Cx("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Px.jsx)(fx.f, {
                      className: "DocsSidebarButton",
                      onClick: Ax,
                      children: Cx("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Px.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: fE
              }), (0, Px.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ix && EE > 0 && (0, Px.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Px.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [gx + 1, " / ", EE]
                  }), (0, Px.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      KE(-1)
                    },
                    children: "\u25b2"
                  }), (0, Px.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      KE(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Px.jsx)("div", {
                  className: "DocsContent",
                  ref: Fx,
                  dangerouslySetInnerHTML: {
                    __html: xE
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