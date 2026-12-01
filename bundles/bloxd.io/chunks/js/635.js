export const id = 635;
export const ids = [635];
export const modules = {
  54771: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => gr
    });
    var pr = tr(72),
      sr = tr(6017),
      Kr = tr(1920),
      Cr = tr(1218),
      br = tr.n(Cr),
      kr = tr(1678),
      Sr = tr(1317),
      Rr = tr(5995),
      Nr = tr(6006),
      yr = tr(6010),
      qr = tr(1423);

    function Br(rr) {
      return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    Rr.e.registerLanguage("javascript", Nr.c), Rr.e.registerLanguage("typescript", yr.c);

    function ar(rr, Lr) {
      const tr = Br(rr).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Lr}" title="${tr}" aria-label="${tr}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function er(rr, Lr) {
      const tr = [],
        pr = rr.toLowerCase(),
        sr = Lr.toLowerCase();
      let Kr = 0;
      for (; Kr < rr.length;) {
        const Cr = pr.indexOf(sr, Kr);
        if (-1 === Cr) {
          tr.push(rr.slice(Kr));
          break
        }
        Cr > Kr && tr.push(rr.slice(Kr, Cr)), tr.push((0, qr.jsx)("mark", {
          className: "DocsHighlight",
          children: rr.slice(Cr, Cr + Lr.length)
        }, Cr)), Kr = Cr + Lr.length
      }
      return tr
    }
    var Zr = tr(1554),
      vr = tr(1595),
      wr = tr(39067),
      xr = tr(39072);
    const jr = {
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
      gr = (0, pr.memo)((function(rr) {
        var Lr, tr, Cr, Nr, yr, gr, cr;
        let {
          popOutDocs: lr,
          hideDocs: fr,
          tutorialEnabled: ur
        } = rr;
        const [Hr, Er] = (0, pr.useState)(sr.d[0].id), Yr = (0, pr.useRef)(null), Fr = (0, pr.useRef)(null), [ir, nr] = (0, pr.useState)(""), [Dr, Tr] = (0, pr.useState)(0), [Jr, Wr] = (0, pr.useState)(null), [Pr, or] = (0, pr.useState)(!1), [Or, Ar] = (0, pr.useState)(160), dr = (0, pr.useRef)(!1), Ir = (0, pr.useRef)(null), Xr = (0, wr.o)("docsOverview"), [Mr, hr] = (0, pr.useState)(0), mr = Object.values(jr).some((rr => (null === rr || void 0 === rr ? void 0 : rr.tabStep) === Xr));
        (0, pr.useEffect)((() => {
          mr && ir.length > 0 && (nr(""), hr((rr => rr + 1)))
        }), [mr, ir]);
        const Gr = ir.length > 0,
          Qr = (0, pr.useMemo)((() => function(rr) {
            if (!rr) return [];
            const Lr = rr.toLowerCase(),
              tr = [];
            for (const pr of sr.d) {
              const rr = pr.content.toLowerCase();
              let sr = 0,
                Kr = -1,
                Cr = 0,
                br = rr.indexOf(Lr, Cr);
              for (; - 1 !== br;) - 1 === Kr && (Kr = br), sr++, Cr = br + Lr.length, br = rr.indexOf(Lr, Cr);
              if (0 === sr) continue;
              const kr = Math.max(0, Kr - 40),
                Sr = Math.min(pr.content.length, Kr + Lr.length + 40),
                Rr = (kr > 0 ? "..." : "") + pr.content.slice(kr, Sr).replace(/\n/g, " ") + (Sr < pr.content.length ? "..." : "");
              tr.push({
                doc: pr,
                matchCount: sr,
                snippet: Rr
              })
            }
            return tr.sort(((rr, Lr) => Lr.matchCount - rr.matchCount)), tr
          }(ir)), [ir]),
          Vr = Gr ? null !== (Lr = null !== (tr = null === (Cr = Qr.find((rr => rr.doc.id === Hr))) || void 0 === Cr ? void 0 : Cr.doc) && void 0 !== tr ? tr : null === (Nr = Qr[0]) || void 0 === Nr ? void 0 : Nr.doc) && void 0 !== Lr ? Lr : null : null !== (yr = sr.d.find((rr => rr.id === Hr))) && void 0 !== yr ? yr : sr.d[0],
          {
            t: zr
          } = (0, Sr.z)(),
          Ur = zr("codeEditor:copySnippet"),
          rL = (0, pr.useMemo)((() => Vr ? function(rr, Lr, tr, pr) {
            let sr = Lr;
            sr = sr.replace(/\r\n/g, "\n");
            const Kr = [];
            sr = sr.replace(/```(\w*)\n([\s\S]*?)```/g, ((rr, Lr, pr) => {
              const sr = Kr.length;
              let Cr = Br(pr);
              try {
                Cr = Rr.e.highlight(pr.trimEnd(), {
                  language: Lr
                }).value
              } catch (br) {
                console.warn("Could not highlight documentation code block", br)
              }
              return Kr.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Lr}"><code>${Cr}</code></pre>${ar(tr,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${sr}\0`
            })), sr = sr.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Lr, pr, sr) => {
              const Cr = Kr.length,
                br = 2 === pr.length ? sr.replace(/^ (.*) $/, "$1") : sr;
              let kr = Br(br);
              try {
                "apiReference" !== rr && "callbacks" !== rr || (kr = Rr.e.highlight(br.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Sr) {
                console.warn("Could not highlight documentation snippet", Sr)
              }
              return Kr.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${kr}</code>${ar(tr,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Cr}\0`
            })), sr = Br(sr), sr = sr.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), sr = sr.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), sr = sr.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), sr = sr.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), sr = sr.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), sr = sr.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((rr, Lr, tr) => tr.startsWith("#") ? `<a class="DocsAnchor" data-id="${tr}">${Lr}</a>` : `<a href="${tr}" target="_blank" rel="noopener noreferrer">${Lr}</a>`)), sr = sr.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((rr, Lr, tr, pr) => `<table class="DocsTable"><thead><tr>${Lr.split("|").slice(1,-1).map((rr=>`<th>${rr.trim()}</th>`)).join("")}</tr></thead><tbody>${pr.trim().split("\n").map((rr=>`<tr>${rr.split("|").slice(1,-1).map((rr=>`<td>${rr.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), sr = sr.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((rr, Lr) => function(rr, Lr) {
              const tr = "*" === Lr,
                pr = [];
              for (const br of rr.split("\n")) {
                const rr = br.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                rr && pr.push({
                  indent: rr[1].replace(/\t/g, "  ").length,
                  content: rr[2]
                })
              }
              let sr = "";
              const Kr = [],
                Cr = tr ? "ol" : "ul";
              for (const {
                  indent: br,
                  content: kr
                }
                of pr) {
                for (; Kr.length > 0 && br < Kr[Kr.length - 1];) sr += `</${Cr}></li>`, Kr.pop();
                (0 === Kr.length || br > Kr[Kr.length - 1]) && (Kr.length > 0 && (sr = sr.replace(/<\/li>$/, "")), sr += `<${Cr} class="DocsList">`, Kr.push(br)), sr += `<li class="DocsListItem">${kr}</li>`
              }
              for (; Kr.length > 0;) sr += `</${Cr}>`, Kr.pop(), Kr.length > 0 && (sr += "</li>");
              return sr
            }(rr, Lr))), sr = sr.replace(/\n{2,}/g, "\n<br/>\n");
            for (let Cr = 0; Cr < Kr.length; Cr++) sr = sr.replace(`\0PLACEHOLDER_${Cr}\0`, Kr[Cr]);
            if (pr) {
              const rr = Br(pr).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Lr = new RegExp(rr, "gi");
              sr = sr.replace(/([^<>]+)(?=<|$)/g, (rr => rr.replace(Lr, (rr => `<mark class="DocsHighlight">${rr}</mark>`))))
            }
            return sr
          }(Vr.id, Vr.content, Ur, Gr ? ir : void 0) : ""), [Vr, Ur, Gr, ir]);
        (0, pr.useEffect)((() => {
          const rr = Fr.current;
          if (!rr) return;
          const Lr = rr => {
            var Lr, tr, pr, sr, Kr;
            const Cr = null === (Lr = (tr = rr.target).closest) || void 0 === Lr ? void 0 : Lr.call(tr, ".DocsCopyButton");
            if (!Cr) return;
            rr.preventDefault(), rr.stopPropagation();
            const br = null !== (pr = null === (sr = Cr.parentElement) || void 0 === sr || null === (Kr = sr.querySelector("code")) || void 0 === Kr ? void 0 : Kr.textContent) && void 0 !== pr ? pr : "";
            navigator.clipboard.writeText(br.trimEnd()).then((() => {
              Cr.classList.add("Copied"), setTimeout((() => {
                Cr.classList.remove("Copied")
              }), 1500)
            })).catch((rr => {
              console.warn("Could not copy documentation code", rr)
            }))
          };
          return rr.addEventListener("click", Lr, !0), () => {
            rr.removeEventListener("click", Lr, !0)
          }
        }), []);
        const [LL, tL] = (0, pr.useState)(0);
        (0, pr.useEffect)((() => {
          if (!Gr || !Fr.current) return void tL(0);
          const rr = Fr.current.querySelectorAll(".DocsHighlight").length;
          tL(rr)
        }), [Gr, rL]), (0, pr.useEffect)((() => {
          if (null === Jr || !Fr.current) return;
          Wr(null);
          const rr = Fr.current.querySelectorAll(".DocsHighlight");
          if (0 === rr.length) return;
          const Lr = Math.min(Jr, rr.length - 1);
          Tr(Lr), rr.forEach((rr => {
            rr.classList.remove("DocsHighlightActive")
          })), rr[Lr].classList.add("DocsHighlightActive"), rr[Lr].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Jr, rL]);
        const pL = (0, pr.useCallback)((rr => {
            if (!Fr.current) return;
            const Lr = Fr.current.querySelectorAll(".DocsHighlight");
            if (0 === Lr.length) return;
            const tr = (Dr + rr + Lr.length) % Lr.length;
            Tr(tr), Wr(tr)
          }), [Dr]),
          sL = (0, pr.useCallback)((rr => {
            var Lr;
            const tr = null === (Lr = jr[rr]) || void 0 === Lr ? void 0 : Lr.tabStep;
            tr && tr === Xr && (0, xr.f)(tr), rr !== Hr ? (or(!0), Er(rr), Tr(0), Fr.current && (Fr.current.scrollTop = 0), Gr && Wr(0)) : or(!Pr)
          }), [Gr, Hr, Pr, Xr]),
          KL = (0, pr.useCallback)((rr => {
            var Lr;
            const tr = Array.from((null === (Lr = Fr.current) || void 0 === Lr ? void 0 : Lr.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Lr => {
              var tr;
              return null === (tr = Lr.textContent) || void 0 === tr ? void 0 : tr.includes(rr)
            }));
            tr && tr.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Fr]),
          CL = (0, pr.useCallback)((rr => {
            var Lr, tr;
            const pr = null !== (Lr = null === (tr = Yr.current) || void 0 === tr ? void 0 : tr.clientWidth) && void 0 !== Lr ? Lr : window.innerWidth,
              sr = Math.max(120, pr - 200);
            return Math.min(Math.max(rr, 120), sr)
          }), []),
          bL = (0, pr.useCallback)((() => {
            var rr;
            dr.current && (dr.current = !1, null === (rr = Yr.current) || void 0 === rr || rr.classList.remove("DocsSidebarResizing"))
          }), []),
          kL = (0, pr.useCallback)((rr => {
            var Lr;
            rr.preventDefault(), dr.current = !0, null === (Lr = Yr.current) || void 0 === Lr || Lr.classList.add("DocsSidebarResizing")
          }), []);
        (0, pr.useEffect)((() => {
          const rr = Yr.current,
            Lr = rr => {
              if (!dr.current || !Yr.current) return;
              const Lr = Yr.current.getBoundingClientRect().left;
              Ar(CL(rr.clientX - Lr))
            };
          return window.addEventListener("mousemove", Lr), window.addEventListener("mouseup", bL), () => {
            window.removeEventListener("mousemove", Lr), window.removeEventListener("mouseup", bL), null === rr || void 0 === rr || rr.classList.remove("DocsSidebarResizing")
          }
        }), [CL, bL]);
        const SL = (0, pr.useCallback)((rr => {
          if (rr) {
            const [Lr, tr] = rr.slice(1).split("-");
            tr && (Ir.current = {
              docId: Lr,
              subsection: tr
            }), Lr && sL(Lr)
          }
        }), [sL]);
        (0, pr.useEffect)((() => {
          const rr = Ir.current;
          rr && Hr === rr.docId && (setTimeout((() => {
            KL(rr.subsection)
          }), 0), Ir.current = null)
        })), (0, pr.useEffect)((() => {
          if (!Fr.current) return;
          Fr.current.querySelectorAll("a.DocsAnchor").forEach((rr => {
            rr.addEventListener("click", (Lr => {
              Lr.preventDefault(), SL(rr.dataset.id)
            }))
          }))
        }), [Hr, SL]);
        const RL = Object.values(jr).find((rr => (null === rr || void 0 === rr ? void 0 : rr.pageStep) === Xr));
        return (0, qr.jsx)(wr.l, {
          tutorial: "docsOverview",
          step: null !== (gr = null === RL || void 0 === RL ? void 0 : RL.pageStep) && void 0 !== gr ? gr : "docsPanel",
          text: zr(null !== (cr = null === RL || void 0 === RL ? void 0 : RL.pageText) && void 0 !== cr ? cr : "codeEditor:tutorialDocsPanel"),
          enabled: ur,
          placement: "left",
          onPrevious: RL ? void 0 : fr,
          children: (0, qr.jsxs)("div", {
            className: "DocsPanel",
            ref: Yr,
            children: [(0, qr.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, qr.jsx)("span", {
                className: "DocsPanelTitle",
                children: zr("general:docs")
              })
            }), (0, qr.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, qr.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Or,
                  minWidth: Or,
                  maxWidth: Or
                },
                children: [(0, qr.jsx)(Kr.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: rr => {
                    nr(rr), Tr(0), Wr(0)
                  }
                }, Mr), (0, qr.jsx)("div", {
                  className: "DocsNavList",
                  children: Gr ? Qr.map((rr => (0, qr.jsxs)("div", {
                    className: br()("DocsNavItem", "SearchResult", {
                      Active: rr.doc.id === (null === Vr || void 0 === Vr ? void 0 : Vr.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      sL(rr.doc.id)
                    },
                    children: [(0, qr.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [rr.doc.title, (0, qr.jsx)("span", {
                        className: "SearchResultCount",
                        children: rr.matchCount
                      })]
                    }), (0, qr.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: er(rr.snippet, ir)
                    })]
                  }, rr.doc.id))) : sr.d.map((rr => {
                    const Lr = (0, qr.jsxs)("div", {
                        className: br()("DocsNavItem", {
                          Active: rr.id === (null === Vr || void 0 === Vr ? void 0 : Vr.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          sL(rr.id)
                        },
                        children: [(0, qr.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: rr.title
                        }), rr.subsections && rr.id === (null === Vr || void 0 === Vr ? void 0 : Vr.id) && Pr && (0, qr.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, qr.jsx)(Zr.d, {
                            name: "angle-down"
                          })
                        }), rr.subsections && (rr.id !== (null === Vr || void 0 === Vr ? void 0 : Vr.id) || !Pr) && (0, qr.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, qr.jsx)(Zr.d, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      tr = jr[rr.id];
                    return (0, qr.jsxs)(pr.Fragment, {
                      children: [tr && (0, qr.jsx)(wr.l, {
                        tutorial: "docsOverview",
                        step: tr.tabStep,
                        text: zr(tr.tabText),
                        enabled: ur,
                        placement: "left",
                        waitForClick: !0,
                        children: Lr
                      }), !tr && Lr, Pr && rr.subsections && rr.id === (null === Vr || void 0 === Vr ? void 0 : Vr.id) && rr.subsections.map((rr => (0, qr.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          KL(rr)
                        },
                        children: rr
                      }, rr)))]
                    }, rr.id)
                  }))
                }), (0, qr.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, qr.jsx)(vr.i, {
                    tooltipInner: zr("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, qr.jsx)(kr.d, {
                      className: "DocsSidebarButton",
                      onClick: lr,
                      children: zr("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, qr.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: kL
              }), (0, qr.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Gr && LL > 0 && (0, qr.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, qr.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Dr + 1, " / ", LL]
                  }), (0, qr.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pL(-1)
                    },
                    children: "\u25b2"
                  }), (0, qr.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      pL(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, qr.jsx)("div", {
                  className: "DocsContent",
                  ref: Fr,
                  dangerouslySetInnerHTML: {
                    __html: rL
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