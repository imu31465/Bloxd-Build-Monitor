export const id = 329;
export const ids = [329];
export const modules = {
  53423: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Of
    });
    var bf = If(77),
      ef = If(6908),
      Lf = If(2061),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(1768),
      df = If(1379),
      sf = If(6892),
      Df = If(6896),
      zf = If(6904),
      uf = If(1474);

    function Xf(ff) {
      return ff.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    sf.e.registerLanguage("javascript", Df.c), sf.e.registerLanguage("typescript", zf.c);

    function of(ff, tf) {
      const If = Xf(ff).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${tf}" title="${If}" aria-label="${If}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Cf(ff, tf) {
      const If = [],
        bf = ff.toLowerCase(),
        ef = tf.toLowerCase();
      let Lf = 0;
      for (; Lf < ff.length;) {
        const nf = bf.indexOf(ef, Lf);
        if (-1 === nf) {
          If.push(ff.slice(Lf));
          break
        }
        nf > Lf && If.push(ff.slice(Lf, nf)), If.push((0, uf.jsx)("mark", {
          className: "DocsHighlight",
          children: ff.slice(nf, nf + tf.length)
        }, nf)), Lf = nf + tf.length
      }
      return If
    }
    var wf = If(1686),
      Uf = If(1651),
      Jf = If(40724),
      rf = If(40728);
    const Tf = {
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
      Of = (0, bf.memo)((function(ff) {
        var tf, If, nf, Df, zf, Of, kf;
        let {
          popOutDocs: Kf,
          hideDocs: lf,
          tutorialEnabled: Bf
        } = ff;
        const [Qf, Yf] = (0, bf.useState)(ef.e[0].id), Af = (0, bf.useRef)(null), Sf = (0, bf.useRef)(null), [Vf, jf] = (0, bf.useState)(""), [Rf, Pf] = (0, bf.useState)(0), [yf, mf] = (0, bf.useState)(null), [hf, vf] = (0, bf.useState)(!1), [Nf, Gf] = (0, bf.useState)(160), Zf = (0, bf.useRef)(!1), xf = (0, bf.useRef)(null), Mf = (0, Jf.h)("docsOverview"), [Wf, qf] = (0, bf.useState)(0), gf = Object.values(Tf).some((ff => (null === ff || void 0 === ff ? void 0 : ff.tabStep) === Mf));
        (0, bf.useEffect)((() => {
          gf && Vf.length > 0 && (jf(""), qf((ff => ff + 1)))
        }), [gf, Vf]);
        const pf = Vf.length > 0,
          Ff = (0, bf.useMemo)((() => function(ff) {
            if (!ff) return [];
            const tf = ff.toLowerCase(),
              If = [];
            for (const bf of ef.e) {
              const ff = bf.content.toLowerCase();
              let ef = 0,
                Lf = -1,
                nf = 0,
                Ef = ff.indexOf(tf, nf);
              for (; - 1 !== Ef;) - 1 === Lf && (Lf = Ef), ef++, nf = Ef + tf.length, Ef = ff.indexOf(tf, nf);
              if (0 === ef) continue;
              const af = Math.max(0, Lf - 40),
                df = Math.min(bf.content.length, Lf + tf.length + 40),
                sf = (af > 0 ? "..." : "") + bf.content.slice(af, df).replace(/\n/g, " ") + (df < bf.content.length ? "..." : "");
              If.push({
                doc: bf,
                matchCount: ef,
                snippet: sf
              })
            }
            return If.sort(((ff, tf) => tf.matchCount - ff.matchCount)), If
          }(Vf)), [Vf]),
          Hf = pf ? null !== (tf = null !== (If = null === (nf = Ff.find((ff => ff.doc.id === Qf))) || void 0 === nf ? void 0 : nf.doc) && void 0 !== If ? If : null === (Df = Ff[0]) || void 0 === Df ? void 0 : Df.doc) && void 0 !== tf ? tf : null : null !== (zf = ef.e.find((ff => ff.id === Qf))) && void 0 !== zf ? zf : ef.e[0],
          {
            t: ft
          } = (0, df.B)(),
          tt = ft("codeEditor:copySnippet"),
          It = (0, bf.useMemo)((() => Hf ? function(ff, tf, If, bf) {
            let ef = tf;
            ef = ef.replace(/\r\n/g, "\n");
            const Lf = [];
            ef = ef.replace(/```(\w*)\n([\s\S]*?)```/g, ((ff, tf, bf) => {
              const ef = Lf.length;
              let nf = Xf(bf);
              try {
                nf = sf.e.highlight(bf.trimEnd(), {
                  language: tf
                }).value
              } catch (Ef) {
                console.warn("Could not highlight documentation code block", Ef)
              }
              return Lf.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${tf}"><code>${nf}</code></pre>${of(If,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${ef}\0`
            })), ef = ef.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((tf, bf, ef) => {
              const nf = Lf.length,
                Ef = 2 === bf.length ? ef.replace(/^ (.*) $/, "$1") : ef;
              let af = Xf(Ef);
              try {
                "apiReference" !== ff && "callbacks" !== ff || (af = sf.e.highlight(Ef.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (df) {
                console.warn("Could not highlight documentation snippet", df)
              }
              return Lf.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${af}</code>${of(If,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${nf}\0`
            })), ef = Xf(ef), ef = ef.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), ef = ef.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), ef = ef.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), ef = ef.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), ef = ef.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), ef = ef.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((ff, tf, If) => If.startsWith("#") ? `<a class="DocsAnchor" data-id="${If}">${tf}</a>` : `<a href="${If}" target="_blank" rel="noopener noreferrer">${tf}</a>`)), ef = ef.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((ff, tf, If, bf) => `<table class="DocsTable"><thead><tr>${tf.split("|").slice(1,-1).map((ff=>`<th>${ff.trim()}</th>`)).join("")}</tr></thead><tbody>${bf.trim().split("\n").map((ff=>`<tr>${ff.split("|").slice(1,-1).map((ff=>`<td>${ff.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), ef = ef.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((ff, tf) => function(ff, tf) {
              const If = "*" === tf,
                bf = [];
              for (const Ef of ff.split("\n")) {
                const ff = Ef.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                ff && bf.push({
                  indent: ff[1].replace(/\t/g, "  ").length,
                  content: ff[2]
                })
              }
              let ef = "";
              const Lf = [],
                nf = If ? "ol" : "ul";
              for (const {
                  indent: Ef,
                  content: af
                }
                of bf) {
                for (; Lf.length > 0 && Ef < Lf[Lf.length - 1];) ef += `</${nf}></li>`, Lf.pop();
                (0 === Lf.length || Ef > Lf[Lf.length - 1]) && (Lf.length > 0 && (ef = ef.replace(/<\/li>$/, "")), ef += `<${nf} class="DocsList">`, Lf.push(Ef)), ef += `<li class="DocsListItem">${af}</li>`
              }
              for (; Lf.length > 0;) ef += `</${nf}>`, Lf.pop(), Lf.length > 0 && (ef += "</li>");
              return ef
            }(ff, tf))), ef = ef.replace(/\n{2,}/g, "\n<br/>\n");
            for (let nf = 0; nf < Lf.length; nf++) ef = ef.replace(`\0PLACEHOLDER_${nf}\0`, Lf[nf]);
            if (bf) {
              const ff = Xf(bf).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                tf = new RegExp(ff, "gi");
              ef = ef.replace(/([^<>]+)(?=<|$)/g, (ff => ff.replace(tf, (ff => `<mark class="DocsHighlight">${ff}</mark>`))))
            }
            return ef
          }(Hf.id, Hf.content, tt, pf ? Vf : void 0) : ""), [Hf, tt, pf, Vf]);
        (0, bf.useEffect)((() => {
          const ff = Sf.current;
          if (!ff) return;
          const tf = ff => {
            var tf, If, bf, ef, Lf;
            const nf = null === (tf = (If = ff.target).closest) || void 0 === tf ? void 0 : tf.call(If, ".DocsCopyButton");
            if (!nf) return;
            ff.preventDefault(), ff.stopPropagation();
            const Ef = null !== (bf = null === (ef = nf.parentElement) || void 0 === ef || null === (Lf = ef.querySelector("code")) || void 0 === Lf ? void 0 : Lf.textContent) && void 0 !== bf ? bf : "";
            navigator.clipboard.writeText(Ef.trimEnd()).then((() => {
              nf.classList.add("Copied"), setTimeout((() => {
                nf.classList.remove("Copied")
              }), 1500)
            })).catch((ff => {
              console.warn("Could not copy documentation code", ff)
            }))
          };
          return ff.addEventListener("click", tf, !0), () => {
            ff.removeEventListener("click", tf, !0)
          }
        }), []);
        const [bt, et] = (0, bf.useState)(0);
        (0, bf.useEffect)((() => {
          if (!pf || !Sf.current) return void et(0);
          const ff = Sf.current.querySelectorAll(".DocsHighlight").length;
          et(ff)
        }), [pf, It]), (0, bf.useEffect)((() => {
          if (null === yf || !Sf.current) return;
          mf(null);
          const ff = Sf.current.querySelectorAll(".DocsHighlight");
          if (0 === ff.length) return;
          const tf = Math.min(yf, ff.length - 1);
          Pf(tf), ff.forEach((ff => {
            ff.classList.remove("DocsHighlightActive")
          })), ff[tf].classList.add("DocsHighlightActive"), ff[tf].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [yf, It]);
        const Lt = (0, bf.useCallback)((ff => {
            if (!Sf.current) return;
            const tf = Sf.current.querySelectorAll(".DocsHighlight");
            if (0 === tf.length) return;
            const If = (Rf + ff + tf.length) % tf.length;
            Pf(If), mf(If)
          }), [Rf]),
          nt = (0, bf.useCallback)((ff => {
            var tf;
            const If = null === (tf = Tf[ff]) || void 0 === tf ? void 0 : tf.tabStep;
            If && If === Mf && (0, rf.g)(If), ff !== Qf ? (vf(!0), Yf(ff), Pf(0), Sf.current && (Sf.current.scrollTop = 0), pf && mf(0)) : vf(!hf)
          }), [pf, Qf, hf, Mf]),
          Et = (0, bf.useCallback)((ff => {
            var tf;
            const If = Array.from((null === (tf = Sf.current) || void 0 === tf ? void 0 : tf.querySelectorAll(".DocsH2, .DocsH3")) || []).find((tf => {
              var If;
              return null === (If = tf.textContent) || void 0 === If ? void 0 : If.includes(ff)
            }));
            If && If.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [Sf]),
          dt = (0, bf.useCallback)((ff => {
            var tf, If;
            const bf = null !== (tf = null === (If = Af.current) || void 0 === If ? void 0 : If.clientWidth) && void 0 !== tf ? tf : window.innerWidth,
              ef = Math.max(120, bf - 200);
            return Math.min(Math.max(ff, 120), ef)
          }), []),
          ct = (0, bf.useCallback)((() => {
            var ff;
            Zf.current && (Zf.current = !1, null === (ff = Af.current) || void 0 === ff || ff.classList.remove("DocsSidebarResizing"))
          }), []),
          st = (0, bf.useCallback)((ff => {
            var tf;
            ff.preventDefault(), Zf.current = !0, null === (tf = Af.current) || void 0 === tf || tf.classList.add("DocsSidebarResizing")
          }), []);
        (0, bf.useEffect)((() => {
          const ff = Af.current,
            tf = ff => {
              if (!Zf.current || !Af.current) return;
              const tf = Af.current.getBoundingClientRect().left;
              Gf(dt(ff.clientX - tf))
            };
          return window.addEventListener("mousemove", tf), window.addEventListener("mouseup", ct), () => {
            window.removeEventListener("mousemove", tf), window.removeEventListener("mouseup", ct), null === ff || void 0 === ff || ff.classList.remove("DocsSidebarResizing")
          }
        }), [dt, ct]);
        const Dt = (0, bf.useCallback)((ff => {
          if (ff) {
            const [tf, If] = ff.slice(1).split("-");
            If && (xf.current = {
              docId: tf,
              subsection: If
            }), tf && nt(tf)
          }
        }), [nt]);
        (0, bf.useEffect)((() => {
          const ff = xf.current;
          ff && Qf === ff.docId && (setTimeout((() => {
            Et(ff.subsection)
          }), 0), xf.current = null)
        })), (0, bf.useEffect)((() => {
          if (!Sf.current) return;
          Sf.current.querySelectorAll("a.DocsAnchor").forEach((ff => {
            ff.addEventListener("click", (tf => {
              tf.preventDefault(), Dt(ff.dataset.id)
            }))
          }))
        }), [Qf, Dt]);
        const zt = Object.values(Tf).find((ff => (null === ff || void 0 === ff ? void 0 : ff.pageStep) === Mf));
        return (0, uf.jsx)(Jf.f, {
          tutorial: "docsOverview",
          step: null !== (Of = null === zt || void 0 === zt ? void 0 : zt.pageStep) && void 0 !== Of ? Of : "docsPanel",
          text: ft(null !== (kf = null === zt || void 0 === zt ? void 0 : zt.pageText) && void 0 !== kf ? kf : "codeEditor:tutorialDocsPanel"),
          enabled: Bf,
          placement: "left",
          onPrevious: zt ? void 0 : lf,
          children: (0, uf.jsxs)("div", {
            className: "DocsPanel",
            ref: Af,
            children: [(0, uf.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, uf.jsx)("span", {
                className: "DocsPanelTitle",
                children: ft("general:docs")
              })
            }), (0, uf.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, uf.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Nf,
                  minWidth: Nf,
                  maxWidth: Nf
                },
                children: [(0, uf.jsx)(Lf.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: ff => {
                    jf(ff), Pf(0), mf(0)
                  }
                }, Wf), (0, uf.jsx)("div", {
                  className: "DocsNavList",
                  children: pf ? Ff.map((ff => (0, uf.jsxs)("div", {
                    className: Ef()("DocsNavItem", "SearchResult", {
                      Active: ff.doc.id === (null === Hf || void 0 === Hf ? void 0 : Hf.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      nt(ff.doc.id)
                    },
                    children: [(0, uf.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [ff.doc.title, (0, uf.jsx)("span", {
                        className: "SearchResultCount",
                        children: ff.matchCount
                      })]
                    }), (0, uf.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Cf(ff.snippet, Vf)
                    })]
                  }, ff.doc.id))) : ef.e.map((ff => {
                    const tf = (0, uf.jsxs)("div", {
                        className: Ef()("DocsNavItem", {
                          Active: ff.id === (null === Hf || void 0 === Hf ? void 0 : Hf.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          nt(ff.id)
                        },
                        children: [(0, uf.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: ff.title
                        }), ff.subsections && ff.id === (null === Hf || void 0 === Hf ? void 0 : Hf.id) && hf && (0, uf.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, uf.jsx)(wf.b, {
                            name: "angle-down"
                          })
                        }), ff.subsections && (ff.id !== (null === Hf || void 0 === Hf ? void 0 : Hf.id) || !hf) && (0, uf.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, uf.jsx)(wf.b, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      If = Tf[ff.id];
                    return (0, uf.jsxs)(bf.Fragment, {
                      children: [If && (0, uf.jsx)(Jf.f, {
                        tutorial: "docsOverview",
                        step: If.tabStep,
                        text: ft(If.tabText),
                        enabled: Bf,
                        placement: "left",
                        waitForClick: !0,
                        children: tf
                      }), !If && tf, hf && ff.subsections && ff.id === (null === Hf || void 0 === Hf ? void 0 : Hf.id) && ff.subsections.map((ff => (0, uf.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Et(ff)
                        },
                        children: ff
                      }, ff)))]
                    }, ff.id)
                  }))
                }), (0, uf.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, uf.jsx)(Uf.c, {
                    tooltipInner: ft("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, uf.jsx)(af.i, {
                      className: "DocsSidebarButton",
                      onClick: Kf,
                      children: ft("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, uf.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: st
              }), (0, uf.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [pf && bt > 0 && (0, uf.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, uf.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Rf + 1, " / ", bt]
                  }), (0, uf.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Lt(-1)
                    },
                    children: "\u25b2"
                  }), (0, uf.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      Lt(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, uf.jsx)("div", {
                  className: "DocsContent",
                  ref: Sf,
                  dangerouslySetInnerHTML: {
                    __html: It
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
for (const ff in modules) Object.freeze(modules[ff]);