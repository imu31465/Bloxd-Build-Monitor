export const id = 375;
export const ids = [375];
export const modules = {
  55466: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => nk
    });
    var rk = jk(76),
      Yk = jk(7733),
      Qk = jk(2307),
      wk = jk(1383),
      Tk = jk.n(wk),
      ck = jk(1970),
      yk = jk(1528),
      Uk = jk(7720),
      Ak = jk(7765),
      Ck = jk(7725),
      Ek = jk(7727),
      Gk = jk(1413);

    function Lk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function Dk(kk) {
      const Rk = [];
      for (const Qk of kk.split("\n")) {
        const kk = Qk.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        kk && Rk.push({
          indent: kk[1].replace(/\t/g, "  ").length,
          marker: kk[2],
          content: kk[3]
        })
      }
      let jk = "";
      const rk = [],
        Yk = "-" !== Rk[0].marker ? "ol" : "ul";
      for (const {
          indent: Qk,
          content: wk
        }
        of Rk) {
        for (; rk.length > 0 && Qk < rk[rk.length - 1];) jk += `</${Yk}></li>`, rk.pop();
        (0 === rk.length || Qk > rk[rk.length - 1]) && (rk.length > 0 && (jk = jk.replace(/<\/li>$/, "")), jk += `<${Yk} class="DocsList">`, rk.push(Qk)), jk += `<li class="DocsListItem">${wk}</li>`
      }
      for (; rk.length > 0;) jk += `</${Yk}>`, rk.pop(), rk.length > 0 && (jk += "</li>");
      return jk
    }
    Uk.c.registerLanguage("javascript", Ck.c), Uk.c.registerLanguage("typescript", Ek.b);

    function bk(kk, Rk) {
      const jk = Lk(kk).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${Rk}" title="${jk}" aria-label="${jk}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Bk(kk, Rk) {
      const jk = [],
        rk = kk.toLowerCase(),
        Yk = Rk.toLowerCase();
      let Qk = 0;
      for (; Qk < kk.length;) {
        const wk = rk.indexOf(Yk, Qk);
        if (-1 === wk) {
          jk.push(kk.slice(Qk));
          break
        }
        wk > Qk && jk.push(kk.slice(Qk, wk)), jk.push((0, Gk.jsx)("mark", {
          className: "DocsHighlight",
          children: kk.slice(wk, wk + Rk.length)
        }, wk)), Qk = wk + Rk.length
      }
      return jk
    }
    var Ik = jk(1867),
      dk = jk(1842),
      lk = jk(38855),
      Sk = jk(38860);
    const qk = {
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
      nk = (0, rk.memo)((function(kk) {
        var Rk, jk, wk, Ck, Ek, nk, Kk;
        let {
          popOutDocs: ak,
          hideDocs: pk,
          tutorialEnabled: zk
        } = kk;
        const [Fk, Hk] = (0, rk.useState)(Yk.c[0].id), Zk = (0, rk.useRef)(null), tk = (0, rk.useRef)(null), [Xk, xk] = (0, rk.useState)(""), [Jk, Nk] = (0, rk.useState)(0), [vk, fk] = (0, rk.useState)(null), [ik, Vk] = (0, rk.useState)(!1), [sk, uk] = (0, rk.useState)(160), Pk = (0, rk.useRef)(!1), mk = (0, rk.useRef)(null), hk = (0, lk.j)("docsOverview"), [gk, ek] = (0, rk.useState)(0), Wk = Object.values(qk).some((kk => (null === kk || void 0 === kk ? void 0 : kk.tabStep) === hk));
        (0, rk.useEffect)((() => {
          Wk && Xk.length > 0 && (xk(""), ek((kk => kk + 1)))
        }), [Wk, Xk]);
        const Ok = Xk.length > 0,
          Mk = (0, rk.useMemo)((() => function(kk) {
            if (!kk) return [];
            const Rk = kk.toLowerCase(),
              jk = [];
            for (const rk of Yk.c) {
              const kk = rk.content.toLowerCase();
              let Yk = 0,
                Qk = -1,
                wk = 0,
                Tk = kk.indexOf(Rk, wk);
              for (; - 1 !== Tk;) - 1 === Qk && (Qk = Tk), Yk++, wk = Tk + Rk.length, Tk = kk.indexOf(Rk, wk);
              if (0 === Yk) continue;
              const ck = Math.max(0, Qk - 40),
                yk = Math.min(rk.content.length, Qk + Rk.length + 40),
                Uk = (ck > 0 ? "..." : "") + rk.content.slice(ck, yk).replace(/\n/g, " ") + (yk < rk.content.length ? "..." : "");
              jk.push({
                doc: rk,
                matchCount: Yk,
                snippet: Uk
              })
            }
            return jk.sort(((kk, Rk) => Rk.matchCount - kk.matchCount)), jk
          }(Xk)), [Xk]),
          kR = Ok ? null !== (Rk = null !== (jk = null === (wk = Mk.find((kk => kk.doc.id === Fk))) || void 0 === wk ? void 0 : wk.doc) && void 0 !== jk ? jk : null === (Ck = Mk[0]) || void 0 === Ck ? void 0 : Ck.doc) && void 0 !== Rk ? Rk : null : null !== (Ek = Yk.c.find((kk => kk.id === Fk))) && void 0 !== Ek ? Ek : Yk.c[0],
          {
            t: RR
          } = (0, yk.D)(),
          jR = RR("codeEditor:copySnippet"),
          rR = (0, rk.useMemo)((() => kR ? function(kk, Rk, jk, rk) {
            let Yk = Rk;
            Yk = Yk.replace(/\r\n/g, "\n");
            const Qk = [];
            Yk = Yk.replace(/```(\w*)\n([\s\S]*?)```/g, ((kk, Rk, rk) => {
              const Yk = Qk.length;
              let wk = Lk(rk);
              try {
                wk = Uk.c.highlight(rk.trimEnd(), {
                  language: Rk
                }).value
              } catch (Tk) {
                console.warn("Could not highlight documentation code block", Tk)
              }
              return Qk.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Rk}"><code>${wk}</code></pre>${bk(jk,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Yk}\0`
            })), Yk = Yk.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Rk, rk, Yk) => {
              const wk = Qk.length,
                Tk = 2 === rk.length ? Yk.replace(/^ (.*) $/, "$1") : Yk;
              let ck = Lk(Tk);
              try {
                "apiReference" !== kk && "callbacks" !== kk || (ck = Uk.c.highlight(Tk.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (yk) {
                console.warn("Could not highlight documentation snippet", yk)
              }
              return Qk.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${ck}</code>${bk(jk,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${wk}\0`
            })), Yk = Lk(Yk), Yk = Yk.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Yk = Yk.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Yk = Yk.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Yk = Yk.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Yk = Yk.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Yk = Yk.replace(new RegExp(Ak.e.source, "gm"), ((kk, Rk, jk) => `<img class="DocsImage" src="${jk}" alt="${Rk.replace(/"/g,"&quot;")}" loading="lazy">`)), Yk = Yk.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((kk, Rk, jk) => jk.startsWith("#") ? `<a class="DocsAnchor" data-id="${jk}">${Rk}</a>` : `<a href="${jk}" target="_blank" rel="noopener noreferrer">${Rk}</a>`)), Yk = Yk.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((kk, Rk, jk, rk) => `<table class="DocsTable"><thead><tr>${Rk.split("|").slice(1,-1).map((kk=>`<th>${kk.trim()}</th>`)).join("")}</tr></thead><tbody>${rk.trim().split("\n").map((kk=>`<tr>${kk.split("|").slice(1,-1).map((kk=>`<td>${kk.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Yk = Yk.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, Dk), Yk = Yk.replace(/\n{2,}/g, "\n<br/>\n");
            for (let wk = 0; wk < Qk.length; wk++) Yk = Yk.replace(`\0PLACEHOLDER_${wk}\0`, Qk[wk]);
            if (rk) {
              const kk = Lk(rk).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                Rk = new RegExp(kk, "gi");
              Yk = Yk.replace(/([^<>]+)(?=<|$)/g, (kk => kk.replace(Rk, (kk => `<mark class="DocsHighlight">${kk}</mark>`))))
            }
            return Yk
          }(kR.id, kR.content, jR, Ok ? Xk : void 0) : ""), [kR, jR, Ok, Xk]);
        (0, rk.useEffect)((() => {
          const kk = tk.current;
          if (!kk) return;
          const Rk = kk => {
            var Rk, jk, rk, Yk, Qk;
            const wk = null === (Rk = (jk = kk.target).closest) || void 0 === Rk ? void 0 : Rk.call(jk, ".DocsCopyButton");
            if (!wk) return;
            kk.preventDefault(), kk.stopPropagation();
            const Tk = null !== (rk = null === (Yk = wk.parentElement) || void 0 === Yk || null === (Qk = Yk.querySelector("code")) || void 0 === Qk ? void 0 : Qk.textContent) && void 0 !== rk ? rk : "";
            navigator.clipboard.writeText(Tk.trimEnd()).then((() => {
              wk.classList.add("Copied"), setTimeout((() => {
                wk.classList.remove("Copied")
              }), 1500)
            })).catch((kk => {
              console.warn("Could not copy documentation code", kk)
            }))
          };
          return kk.addEventListener("click", Rk, !0), () => {
            kk.removeEventListener("click", Rk, !0)
          }
        }), []);
        const [YR, QR] = (0, rk.useState)(0);
        (0, rk.useEffect)((() => {
          if (!Ok || !tk.current) return void QR(0);
          const kk = tk.current.querySelectorAll(".DocsHighlight").length;
          QR(kk)
        }), [Ok, rR]), (0, rk.useEffect)((() => {
          if (null === vk || !tk.current) return;
          fk(null);
          const kk = tk.current.querySelectorAll(".DocsHighlight");
          if (0 === kk.length) return;
          const Rk = Math.min(vk, kk.length - 1);
          Nk(Rk), kk.forEach((kk => {
            kk.classList.remove("DocsHighlightActive")
          })), kk[Rk].classList.add("DocsHighlightActive"), kk[Rk].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [vk, rR]);
        const wR = (0, rk.useCallback)((kk => {
            if (!tk.current) return;
            const Rk = tk.current.querySelectorAll(".DocsHighlight");
            if (0 === Rk.length) return;
            const jk = (Jk + kk + Rk.length) % Rk.length;
            Nk(jk), fk(jk)
          }), [Jk]),
          TR = (0, rk.useCallback)((kk => {
            var Rk;
            const jk = null === (Rk = qk[kk]) || void 0 === Rk ? void 0 : Rk.tabStep;
            jk && jk === hk && (0, Sk.f)(jk), kk !== Fk ? (Vk(!0), Hk(kk), Nk(0), tk.current && (tk.current.scrollTop = 0), Ok && fk(0)) : Vk(!ik)
          }), [Ok, Fk, ik, hk]),
          cR = (0, rk.useCallback)((kk => {
            var Rk;
            const jk = Array.from((null === (Rk = tk.current) || void 0 === Rk ? void 0 : Rk.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Rk => {
              var jk;
              return null === (jk = Rk.textContent) || void 0 === jk ? void 0 : jk.includes(kk)
            }));
            jk && jk.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [tk]),
          yR = (0, rk.useCallback)((kk => {
            var Rk, jk;
            const rk = null !== (Rk = null === (jk = Zk.current) || void 0 === jk ? void 0 : jk.clientWidth) && void 0 !== Rk ? Rk : window.innerWidth,
              Yk = Math.max(120, rk - 200);
            return Math.min(Math.max(kk, 120), Yk)
          }), []),
          UR = (0, rk.useCallback)((() => {
            var kk;
            Pk.current && (Pk.current = !1, null === (kk = Zk.current) || void 0 === kk || kk.classList.remove("DocsSidebarResizing"))
          }), []),
          AR = (0, rk.useCallback)((kk => {
            var Rk;
            kk.preventDefault(), Pk.current = !0, null === (Rk = Zk.current) || void 0 === Rk || Rk.classList.add("DocsSidebarResizing")
          }), []);
        (0, rk.useEffect)((() => {
          const kk = Zk.current,
            Rk = kk => {
              if (!Pk.current || !Zk.current) return;
              const Rk = Zk.current.getBoundingClientRect().left;
              uk(yR(kk.clientX - Rk))
            };
          return window.addEventListener("mousemove", Rk), window.addEventListener("mouseup", UR), () => {
            window.removeEventListener("mousemove", Rk), window.removeEventListener("mouseup", UR), null === kk || void 0 === kk || kk.classList.remove("DocsSidebarResizing")
          }
        }), [yR, UR]);
        const CR = (0, rk.useCallback)((kk => {
          if (kk) {
            const [Rk, jk] = kk.slice(1).split("-");
            jk && (mk.current = {
              docId: Rk,
              subsection: jk
            }), Rk && TR(Rk)
          }
        }), [TR]);
        (0, rk.useEffect)((() => {
          const kk = mk.current;
          kk && Fk === kk.docId && (setTimeout((() => {
            cR(kk.subsection)
          }), 0), mk.current = null)
        })), (0, rk.useEffect)((() => {
          if (!tk.current) return;
          tk.current.querySelectorAll("a.DocsAnchor").forEach((kk => {
            kk.addEventListener("click", (Rk => {
              Rk.preventDefault(), CR(kk.dataset.id)
            }))
          }))
        }), [Fk, CR]);
        const ER = Object.values(qk).find((kk => (null === kk || void 0 === kk ? void 0 : kk.pageStep) === hk));
        return (0, Gk.jsx)(lk.f, {
          tutorial: "docsOverview",
          step: null !== (nk = null === ER || void 0 === ER ? void 0 : ER.pageStep) && void 0 !== nk ? nk : "docsPanel",
          text: RR(null !== (Kk = null === ER || void 0 === ER ? void 0 : ER.pageText) && void 0 !== Kk ? Kk : "codeEditor:tutorialDocsPanel"),
          enabled: zk,
          placement: "left",
          onPrevious: ER ? void 0 : pk,
          children: (0, Gk.jsxs)("div", {
            className: "DocsPanel",
            ref: Zk,
            children: [(0, Gk.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Gk.jsx)("span", {
                className: "DocsPanelTitle",
                children: RR("general:docs")
              })
            }), (0, Gk.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Gk.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: sk,
                  minWidth: sk,
                  maxWidth: sk
                },
                children: [(0, Gk.jsx)(Qk.d, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: kk => {
                    xk(kk), Nk(0), fk(0)
                  }
                }, gk), (0, Gk.jsx)("div", {
                  className: "DocsNavList",
                  children: Ok ? Mk.map((kk => (0, Gk.jsxs)("div", {
                    className: Tk()("DocsNavItem", "SearchResult", {
                      Active: kk.doc.id === (null === kR || void 0 === kR ? void 0 : kR.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      TR(kk.doc.id)
                    },
                    children: [(0, Gk.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [kk.doc.title, (0, Gk.jsx)("span", {
                        className: "SearchResultCount",
                        children: kk.matchCount
                      })]
                    }), (0, Gk.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Bk(kk.snippet, Xk)
                    })]
                  }, kk.doc.id))) : Yk.c.map((kk => {
                    const Rk = (0, Gk.jsxs)("div", {
                        className: Tk()("DocsNavItem", {
                          Active: kk.id === (null === kR || void 0 === kR ? void 0 : kR.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          TR(kk.id)
                        },
                        children: [(0, Gk.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: kk.title
                        }), kk.subsections && kk.id === (null === kR || void 0 === kR ? void 0 : kR.id) && ik && (0, Gk.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Gk.jsx)(Ik.e, {
                            name: "angle-down"
                          })
                        }), kk.subsections && (kk.id !== (null === kR || void 0 === kR ? void 0 : kR.id) || !ik) && (0, Gk.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Gk.jsx)(Ik.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      jk = qk[kk.id];
                    return (0, Gk.jsxs)(rk.Fragment, {
                      children: [jk && (0, Gk.jsx)(lk.f, {
                        tutorial: "docsOverview",
                        step: jk.tabStep,
                        text: RR(jk.tabText),
                        enabled: zk,
                        placement: "left",
                        waitForClick: !0,
                        children: Rk
                      }), !jk && Rk, ik && kk.subsections && kk.id === (null === kR || void 0 === kR ? void 0 : kR.id) && kk.subsections.map((kk => (0, Gk.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          cR(kk)
                        },
                        children: kk
                      }, kk)))]
                    }, kk.id)
                  }))
                }), (0, Gk.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Gk.jsx)(dk.c, {
                    tooltipInner: RR("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Gk.jsx)(ck.d, {
                      className: "DocsSidebarButton",
                      onClick: ak,
                      children: RR("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Gk.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: AR
              }), (0, Gk.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Ok && YR > 0 && (0, Gk.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Gk.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [Jk + 1, " / ", YR]
                  }), (0, Gk.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      wR(-1)
                    },
                    children: "\u25b2"
                  }), (0, Gk.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      wR(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Gk.jsx)("div", {
                  className: "DocsContent",
                  ref: tk,
                  dangerouslySetInnerHTML: {
                    __html: rR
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
for (const kk in modules) Object.freeze(modules[kk]);