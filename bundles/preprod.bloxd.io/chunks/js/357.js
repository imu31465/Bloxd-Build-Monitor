export const id = 357;
export const ids = [357];
export const modules = {
  54764: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Sp
    });
    var Zp = gp(64),
      Tp = gp(7369),
      zp = gp(2279),
      Op = gp(1396),
      Dp = gp.n(Op),
      ap = gp(1954),
      Bp = gp(1521),
      Ip = gp(7337),
      lp = gp(7354),
      bp = gp(7360),
      jp = gp(1620);

    function qp(pp) {
      return pp.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Ip.d.registerLanguage("javascript", lp.e), Ip.d.registerLanguage("typescript", bp.b);

    function Cp(pp, op) {
      const gp = qp(pp).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${op}" title="${gp}" aria-label="${gp}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function ip(pp, op) {
      const gp = [],
        Zp = pp.toLowerCase(),
        Tp = op.toLowerCase();
      let zp = 0;
      for (; zp < pp.length;) {
        const Op = Zp.indexOf(Tp, zp);
        if (-1 === Op) {
          gp.push(pp.slice(zp));
          break
        }
        Op > zp && gp.push(pp.slice(zp, Op)), gp.push((0, jp.jsx)("mark", {
          className: "DocsHighlight",
          children: pp.slice(Op, Op + op.length)
        }, Op)), zp = Op + op.length
      }
      return gp
    }
    var Up = gp(1875),
      rp = gp(1847),
      dp = gp(37784),
      Vp = gp(37793);
    const vp = {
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
      Sp = (0, Zp.memo)((function(pp) {
        var op, gp, Op, lp, bp, Sp, Rp;
        let {
          popOutDocs: Fp,
          hideDocs: Ap,
          tutorialEnabled: yp
        } = pp;
        const [sp, Jp] = (0, Zp.useState)(Tp.b[0].id), Lp = (0, Zp.useRef)(null), kp = (0, Zp.useRef)(null), [Mp, np] = (0, Zp.useState)(""), [Xp, mp] = (0, Zp.useState)(0), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(!1), [Pp, Hp] = (0, Zp.useState)(160), Yp = (0, Zp.useRef)(!1), xp = (0, Zp.useRef)(null), Qp = (0, dp.i)("docsOverview"), [Ep, hp] = (0, Zp.useState)(0), tp = Object.values(vp).some((pp => (null === pp || void 0 === pp ? void 0 : pp.tabStep) === Qp));
        (0, Zp.useEffect)((() => {
          tp && Mp.length > 0 && (np(""), hp((pp => pp + 1)))
        }), [tp, Mp]);
        const ep = Mp.length > 0,
          fp = (0, Zp.useMemo)((() => function(pp) {
            if (!pp) return [];
            const op = pp.toLowerCase(),
              gp = [];
            for (const Zp of Tp.b) {
              const pp = Zp.content.toLowerCase();
              let Tp = 0,
                zp = -1,
                Op = 0,
                Dp = pp.indexOf(op, Op);
              for (; - 1 !== Dp;) - 1 === zp && (zp = Dp), Tp++, Op = Dp + op.length, Dp = pp.indexOf(op, Op);
              if (0 === Tp) continue;
              const ap = Math.max(0, zp - 40),
                Bp = Math.min(Zp.content.length, zp + op.length + 40),
                Ip = (ap > 0 ? "..." : "") + Zp.content.slice(ap, Bp).replace(/\n/g, " ") + (Bp < Zp.content.length ? "..." : "");
              gp.push({
                doc: Zp,
                matchCount: Tp,
                snippet: Ip
              })
            }
            return gp.sort(((pp, op) => op.matchCount - pp.matchCount)), gp
          }(Mp)), [Mp]),
          Kp = ep ? null !== (op = null !== (gp = null === (Op = fp.find((pp => pp.doc.id === sp))) || void 0 === Op ? void 0 : Op.doc) && void 0 !== gp ? gp : null === (lp = fp[0]) || void 0 === lp ? void 0 : lp.doc) && void 0 !== op ? op : null : null !== (bp = Tp.b.find((pp => pp.id === sp))) && void 0 !== bp ? bp : Tp.b[0],
          {
            t: Np
          } = (0, Bp.D)(),
          po = Np("codeEditor:copySnippet"),
          oo = (0, Zp.useMemo)((() => Kp ? function(pp, op, gp, Zp) {
            let Tp = op;
            Tp = Tp.replace(/\r\n/g, "\n");
            const zp = [];
            Tp = Tp.replace(/```(\w*)\n([\s\S]*?)```/g, ((pp, op, Zp) => {
              const Tp = zp.length;
              let Op = qp(Zp);
              try {
                Op = Ip.d.highlight(Zp.trimEnd(), {
                  language: op
                }).value
              } catch (Dp) {
                console.warn("Could not highlight documentation code block", Dp)
              }
              return zp.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${op}"><code>${Op}</code></pre>${Cp(gp,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Tp}\0`
            })), Tp = Tp.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((op, Zp, Tp) => {
              const Op = zp.length,
                Dp = 2 === Zp.length ? Tp.replace(/^ (.*) $/, "$1") : Tp;
              let ap = qp(Dp);
              try {
                "apiReference" !== pp && "callbacks" !== pp || (ap = Ip.d.highlight(Dp.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Bp) {
                console.warn("Could not highlight documentation snippet", Bp)
              }
              return zp.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${ap}</code>${Cp(gp,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Op}\0`
            })), Tp = qp(Tp), Tp = Tp.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Tp = Tp.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Tp = Tp.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Tp = Tp.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Tp = Tp.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Tp = Tp.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((pp, op, gp) => gp.startsWith("#") ? `<a class="DocsAnchor" data-id="${gp}">${op}</a>` : `<a href="${gp}" target="_blank" rel="noopener noreferrer">${op}</a>`)), Tp = Tp.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((pp, op, gp, Zp) => `<table class="DocsTable"><thead><tr>${op.split("|").slice(1,-1).map((pp=>`<th>${pp.trim()}</th>`)).join("")}</tr></thead><tbody>${Zp.trim().split("\n").map((pp=>`<tr>${pp.split("|").slice(1,-1).map((pp=>`<td>${pp.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Tp = Tp.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((pp, op) => function(pp, op) {
              const gp = "*" === op,
                Zp = [];
              for (const Dp of pp.split("\n")) {
                const pp = Dp.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                pp && Zp.push({
                  indent: pp[1].replace(/\t/g, "  ").length,
                  content: pp[2]
                })
              }
              let Tp = "";
              const zp = [],
                Op = gp ? "ol" : "ul";
              for (const {
                  indent: Dp,
                  content: ap
                }
                of Zp) {
                for (; zp.length > 0 && Dp < zp[zp.length - 1];) Tp += `</${Op}></li>`, zp.pop();
                (0 === zp.length || Dp > zp[zp.length - 1]) && (zp.length > 0 && (Tp = Tp.replace(/<\/li>$/, "")), Tp += `<${Op} class="DocsList">`, zp.push(Dp)), Tp += `<li class="DocsListItem">${ap}</li>`
              }
              for (; zp.length > 0;) Tp += `</${Op}>`, zp.pop(), zp.length > 0 && (Tp += "</li>");
              return Tp
            }(pp, op))), Tp = Tp.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Op = 0; Op < zp.length; Op++) Tp = Tp.replace(`\0PLACEHOLDER_${Op}\0`, zp[Op]);
            if (Zp) {
              const pp = qp(Zp).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                op = new RegExp(pp, "gi");
              Tp = Tp.replace(/([^<>]+)(?=<|$)/g, (pp => pp.replace(op, (pp => `<mark class="DocsHighlight">${pp}</mark>`))))
            }
            return Tp
          }(Kp.id, Kp.content, po, ep ? Mp : void 0) : ""), [Kp, po, ep, Mp]);
        (0, Zp.useEffect)((() => {
          const pp = kp.current;
          if (!pp) return;
          const op = pp => {
            var op, gp, Zp, Tp, zp;
            const Op = null === (op = (gp = pp.target).closest) || void 0 === op ? void 0 : op.call(gp, ".DocsCopyButton");
            if (!Op) return;
            pp.preventDefault(), pp.stopPropagation();
            const Dp = null !== (Zp = null === (Tp = Op.parentElement) || void 0 === Tp || null === (zp = Tp.querySelector("code")) || void 0 === zp ? void 0 : zp.textContent) && void 0 !== Zp ? Zp : "";
            navigator.clipboard.writeText(Dp.trimEnd()).then((() => {
              Op.classList.add("Copied"), setTimeout((() => {
                Op.classList.remove("Copied")
              }), 1500)
            })).catch((pp => {
              console.warn("Could not copy documentation code", pp)
            }))
          };
          return pp.addEventListener("click", op, !0), () => {
            pp.removeEventListener("click", op, !0)
          }
        }), []);
        const [go, Zo] = (0, Zp.useState)(0);
        (0, Zp.useEffect)((() => {
          if (!ep || !kp.current) return void Zo(0);
          const pp = kp.current.querySelectorAll(".DocsHighlight").length;
          Zo(pp)
        }), [ep, oo]), (0, Zp.useEffect)((() => {
          if (null === Wp || !kp.current) return;
          cp(null);
          const pp = kp.current.querySelectorAll(".DocsHighlight");
          if (0 === pp.length) return;
          const op = Math.min(Wp, pp.length - 1);
          mp(op), pp.forEach((pp => {
            pp.classList.remove("DocsHighlightActive")
          })), pp[op].classList.add("DocsHighlightActive"), pp[op].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Wp, oo]);
        const To = (0, Zp.useCallback)((pp => {
            if (!kp.current) return;
            const op = kp.current.querySelectorAll(".DocsHighlight");
            if (0 === op.length) return;
            const gp = (Xp + pp + op.length) % op.length;
            mp(gp), cp(gp)
          }), [Xp]),
          zo = (0, Zp.useCallback)((pp => {
            var op;
            const gp = null === (op = vp[pp]) || void 0 === op ? void 0 : op.tabStep;
            gp && gp === Qp && (0, Vp.e)(gp), pp !== sp ? (wp(!0), Jp(pp), mp(0), kp.current && (kp.current.scrollTop = 0), ep && cp(0)) : wp(!Gp)
          }), [ep, sp, Gp, Qp]),
          Oo = (0, Zp.useCallback)((pp => {
            var op;
            const gp = Array.from((null === (op = kp.current) || void 0 === op ? void 0 : op.querySelectorAll(".DocsH2, .DocsH3")) || []).find((op => {
              var gp;
              return null === (gp = op.textContent) || void 0 === gp ? void 0 : gp.includes(pp)
            }));
            gp && gp.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [kp]),
          Do = (0, Zp.useCallback)((pp => {
            var op, gp;
            const Zp = null !== (op = null === (gp = Lp.current) || void 0 === gp ? void 0 : gp.clientWidth) && void 0 !== op ? op : window.innerWidth,
              Tp = Math.max(120, Zp - 200);
            return Math.min(Math.max(pp, 120), Tp)
          }), []),
          ao = (0, Zp.useCallback)((() => {
            var pp;
            Yp.current && (Yp.current = !1, null === (pp = Lp.current) || void 0 === pp || pp.classList.remove("DocsSidebarResizing"))
          }), []),
          Bo = (0, Zp.useCallback)((pp => {
            var op;
            pp.preventDefault(), Yp.current = !0, null === (op = Lp.current) || void 0 === op || op.classList.add("DocsSidebarResizing")
          }), []);
        (0, Zp.useEffect)((() => {
          const pp = Lp.current,
            op = pp => {
              if (!Yp.current || !Lp.current) return;
              const op = Lp.current.getBoundingClientRect().left;
              Hp(Do(pp.clientX - op))
            };
          return window.addEventListener("mousemove", op), window.addEventListener("mouseup", ao), () => {
            window.removeEventListener("mousemove", op), window.removeEventListener("mouseup", ao), null === pp || void 0 === pp || pp.classList.remove("DocsSidebarResizing")
          }
        }), [Do, ao]);
        const Io = (0, Zp.useCallback)((pp => {
          if (pp) {
            const [op, gp] = pp.slice(1).split("-");
            gp && (xp.current = {
              docId: op,
              subsection: gp
            }), op && zo(op)
          }
        }), [zo]);
        (0, Zp.useEffect)((() => {
          const pp = xp.current;
          pp && sp === pp.docId && (setTimeout((() => {
            Oo(pp.subsection)
          }), 0), xp.current = null)
        })), (0, Zp.useEffect)((() => {
          if (!kp.current) return;
          kp.current.querySelectorAll("a.DocsAnchor").forEach((pp => {
            pp.addEventListener("click", (op => {
              op.preventDefault(), Io(pp.dataset.id)
            }))
          }))
        }), [sp, Io]);
        const bo = Object.values(vp).find((pp => (null === pp || void 0 === pp ? void 0 : pp.pageStep) === Qp));
        return (0, jp.jsx)(dp.h, {
          tutorial: "docsOverview",
          step: null !== (Sp = null === bo || void 0 === bo ? void 0 : bo.pageStep) && void 0 !== Sp ? Sp : "docsPanel",
          text: Np(null !== (Rp = null === bo || void 0 === bo ? void 0 : bo.pageText) && void 0 !== Rp ? Rp : "codeEditor:tutorialDocsPanel"),
          enabled: yp,
          placement: "left",
          onPrevious: bo ? void 0 : Ap,
          children: (0, jp.jsxs)("div", {
            className: "DocsPanel",
            ref: Lp,
            children: [(0, jp.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, jp.jsx)("span", {
                className: "DocsPanelTitle",
                children: Np("general:docs")
              })
            }), (0, jp.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, jp.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Pp,
                  minWidth: Pp,
                  maxWidth: Pp
                },
                children: [(0, jp.jsx)(zp.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: pp => {
                    np(pp), mp(0), cp(0)
                  }
                }, Ep), (0, jp.jsx)("div", {
                  className: "DocsNavList",
                  children: ep ? fp.map((pp => (0, jp.jsxs)("div", {
                    className: Dp()("DocsNavItem", "SearchResult", {
                      Active: pp.doc.id === (null === Kp || void 0 === Kp ? void 0 : Kp.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      zo(pp.doc.id)
                    },
                    children: [(0, jp.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [pp.doc.title, (0, jp.jsx)("span", {
                        className: "SearchResultCount",
                        children: pp.matchCount
                      })]
                    }), (0, jp.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: ip(pp.snippet, Mp)
                    })]
                  }, pp.doc.id))) : Tp.b.map((pp => {
                    const op = (0, jp.jsxs)("div", {
                        className: Dp()("DocsNavItem", {
                          Active: pp.id === (null === Kp || void 0 === Kp ? void 0 : Kp.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          zo(pp.id)
                        },
                        children: [(0, jp.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: pp.title
                        }), pp.subsections && pp.id === (null === Kp || void 0 === Kp ? void 0 : Kp.id) && Gp && (0, jp.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, jp.jsx)(Up.e, {
                            name: "angle-down"
                          })
                        }), pp.subsections && (pp.id !== (null === Kp || void 0 === Kp ? void 0 : Kp.id) || !Gp) && (0, jp.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, jp.jsx)(Up.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      gp = vp[pp.id];
                    return (0, jp.jsxs)(Zp.Fragment, {
                      children: [gp && (0, jp.jsx)(dp.h, {
                        tutorial: "docsOverview",
                        step: gp.tabStep,
                        text: Np(gp.tabText),
                        enabled: yp,
                        placement: "left",
                        waitForClick: !0,
                        children: op
                      }), !gp && op, Gp && pp.subsections && pp.id === (null === Kp || void 0 === Kp ? void 0 : Kp.id) && pp.subsections.map((pp => (0, jp.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Oo(pp)
                        },
                        children: pp
                      }, pp)))]
                    }, pp.id)
                  }))
                }), (0, jp.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, jp.jsx)(rp.d, {
                    tooltipInner: Np("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, jp.jsx)(ap.d, {
                      className: "DocsSidebarButton",
                      onClick: Fp,
                      children: Np("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, jp.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: Bo
              }), (0, jp.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [ep && go > 0 && (0, jp.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, jp.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Xp + 1, " / ", go]
                  }), (0, jp.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      To(-1)
                    },
                    children: "\u25b2"
                  }), (0, jp.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      To(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, jp.jsx)("div", {
                  className: "DocsContent",
                  ref: kp,
                  dangerouslySetInnerHTML: {
                    __html: oo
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
for (const pp in modules) Object.freeze(modules[pp]);