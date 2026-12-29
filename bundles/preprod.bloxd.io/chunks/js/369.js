export const id = 369;
export const ids = [369];
export const modules = {
  55528: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => nk
    });
    var Xk = Ck(62),
      Sk = Ck(8528),
      Tk = Ck(2391),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(2007),
      Vk = Ck(6025),
      Yk = Ck(1510),
      dk = Ck(8504),
      uk = Ck(8567),
      Kk = Ck(8513),
      Qk = Ck(8521),
      Jk = Ck(1402);

    function Pk(kk) {
      return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }

    function xk(kk) {
      const ek = [];
      for (const Tk of kk.split("\n")) {
        const kk = Tk.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
        kk && ek.push({
          indent: kk[1].replace(/\t/g, "  ").length,
          marker: kk[2],
          content: kk[3]
        })
      }
      let Ck = "";
      const Xk = [],
        Sk = "-" !== ek[0].marker ? "ol" : "ul";
      for (const {
          indent: Tk,
          content: wk
        }
        of ek) {
        for (; Xk.length > 0 && Tk < Xk[Xk.length - 1];) Ck += `</${Sk}></li>`, Xk.pop();
        (0 === Xk.length || Tk > Xk[Xk.length - 1]) && (Xk.length > 0 && (Ck = Ck.replace(/<\/li>$/, "")), Ck += `<${Sk} class="DocsList">`, Xk.push(Tk)), Ck += `<li class="DocsListItem">${wk}</li>`
      }
      for (; Xk.length > 0;) Ck += `</${Sk}>`, Xk.pop(), Xk.length > 0 && (Ck += "</li>");
      return Ck
    }
    dk.b.registerLanguage("javascript", Kk.c), dk.b.registerLanguage("typescript", Qk.e);

    function ck(kk, ek) {
      const Ck = Pk(kk).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${ek}" title="${Ck}" aria-label="${Ck}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function Ak(kk, ek) {
      const Ck = [],
        Xk = kk.toLowerCase(),
        Sk = ek.toLowerCase();
      let Tk = 0;
      for (; Tk < kk.length;) {
        const wk = Xk.indexOf(Sk, Tk);
        if (-1 === wk) {
          Ck.push(kk.slice(Tk));
          break
        }
        wk > Tk && Ck.push(kk.slice(Tk, wk)), Ck.push((0, Jk.jsx)("mark", {
          className: "DocsHighlight",
          children: kk.slice(wk, wk + ek.length)
        }, wk)), Tk = wk + ek.length
      }
      return Ck
    }
    var yk = Ck(1917),
      Uk = Ck(1884),
      Rk = Ck(39864),
      lk = Ck(39870);
    const pk = {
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
      nk = (0, Xk.memo)((function(kk) {
        var ek, Ck, wk, Kk, Qk, nk, fk;
        let {
          popOutDocs: Zk,
          hideDocs: ak,
          tutorialEnabled: qk
        } = kk;
        const [bk, rk] = (0, Xk.useState)(Sk.d[0].id), Mk = (0, Xk.useRef)(null), jk = (0, Xk.useRef)(null), [Lk, zk] = (0, Xk.useState)(""), [hk, Dk] = (0, Xk.useState)(0), [Ek, sk] = (0, Xk.useState)(null), [Ik, tk] = (0, Xk.useState)(!1), [Wk, Hk] = (0, Xk.useState)(160), vk = (0, Xk.useRef)(!1), mk = (0, Xk.useRef)(null), Ok = (0, Rk.j)("docsOverview"), [gk, Nk] = (0, Xk.useState)(0), Bk = Object.values(pk).some((kk => (null === kk || void 0 === kk ? void 0 : kk.tabStep) === Ok));
        (0, Xk.useEffect)((() => {
          Bk && Lk.length > 0 && (zk(""), Nk((kk => kk + 1)))
        }), [Bk, Lk]);
        const Fk = Lk.length > 0,
          ke = (0, Xk.useMemo)((() => function(kk) {
            if (!kk) return [];
            const ek = kk.toLowerCase(),
              Ck = [];
            for (const Xk of Sk.d) {
              const kk = Xk.content.toLowerCase();
              let Sk = 0,
                Tk = -1,
                wk = 0,
                ik = kk.indexOf(ek, wk);
              for (; - 1 !== ik;) - 1 === Tk && (Tk = ik), Sk++, wk = ik + ek.length, ik = kk.indexOf(ek, wk);
              if (0 === Sk) continue;
              const Gk = Math.max(0, Tk - 40),
                Vk = Math.min(Xk.content.length, Tk + ek.length + 40),
                Yk = (Gk > 0 ? "..." : "") + Xk.content.slice(Gk, Vk).replace(/\n/g, " ") + (Vk < Xk.content.length ? "..." : "");
              Ck.push({
                doc: Xk,
                matchCount: Sk,
                snippet: Yk
              })
            }
            return Ck.sort(((kk, ek) => ek.matchCount - kk.matchCount)), Ck
          }(Lk)), [Lk]),
          ee = Fk ? null !== (ek = null !== (Ck = null === (wk = ke.find((kk => kk.doc.id === bk))) || void 0 === wk ? void 0 : wk.doc) && void 0 !== Ck ? Ck : null === (Kk = ke[0]) || void 0 === Kk ? void 0 : Kk.doc) && void 0 !== ek ? ek : null : null !== (Qk = Sk.d.find((kk => kk.id === bk))) && void 0 !== Qk ? Qk : Sk.d[0],
          {
            t: Ce
          } = (0, Yk.D)(),
          Xe = Ce("codeEditor:copySnippet"),
          Se = (0, Xk.useMemo)((() => ee ? function(kk, ek, Ck, Xk) {
            let Sk = ek;
            Sk = Sk.replace(/\r\n/g, "\n");
            const Tk = [];
            Sk = Sk.replace(/```(\w*)\n([\s\S]*?)```/g, ((kk, ek, Xk) => {
              const Sk = Tk.length;
              let wk = Pk(Xk);
              try {
                wk = dk.b.highlight(Xk.trimEnd(), {
                  language: ek
                }).value
              } catch (ik) {
                console.warn("Could not highlight documentation code block", ik)
              }
              return Tk.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${ek}"><code>${wk}</code></pre>${ck(Ck,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${Sk}\0`
            })), Sk = Sk.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((ek, Xk, Sk) => {
              const wk = Tk.length,
                ik = 2 === Xk.length ? Sk.replace(/^ (.*) $/, "$1") : Sk;
              let Gk = Pk(ik);
              try {
                "apiReference" !== kk && "callbacks" !== kk || (Gk = dk.b.highlight(ik.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (Vk) {
                console.warn("Could not highlight documentation snippet", Vk)
              }
              return Tk.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Gk}</code>${ck(Ck,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${wk}\0`
            })), Sk = Pk(Sk), Sk = Sk.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Sk = Sk.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Sk = Sk.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Sk = Sk.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), Sk = Sk.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), Sk = Sk.replace(new RegExp(uk.d.source, "gm"), ((kk, ek, Ck) => `<img class="DocsImage" src="${Ck}" alt="${ek.replace(/"/g,"&quot;")}" loading="lazy">`)), Sk = Sk.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((kk, ek, Ck) => Ck.startsWith("#") ? `<a class="DocsAnchor" data-id="${Ck}">${ek}</a>` : `<a href="${Ck}" target="_blank" rel="noopener noreferrer">${ek}</a>`)), Sk = Sk.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((kk, ek, Ck, Xk) => `<table class="DocsTable"><thead><tr>${ek.split("|").slice(1,-1).map((kk=>`<th>${kk.trim()}</th>`)).join("")}</tr></thead><tbody>${Xk.trim().split("\n").map((kk=>`<tr>${kk.split("|").slice(1,-1).map((kk=>`<td>${kk.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), Sk = Sk.replace(/(?:^[ \t]*(?:[*-]|\d+\.)[ \t]+.+(?:\n|$))+/gm, xk), Sk = Sk.replace(/\n{2,}/g, "\n<br/>\n");
            for (let wk = 0; wk < Tk.length; wk++) Sk = Sk.replace(`\0PLACEHOLDER_${wk}\0`, Tk[wk]);
            if (Xk) {
              const kk = Pk(Xk).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                ek = new RegExp(kk, "gi");
              Sk = Sk.replace(/([^<>]+)(?=<|$)/g, (kk => kk.replace(ek, (kk => `<mark class="DocsHighlight">${kk}</mark>`))))
            }
            return Sk
          }(ee.id, ee.content, Xe, Fk ? Lk : void 0) : ""), [ee, Xe, Fk, Lk]);
        (0, Xk.useEffect)((() => {
          const kk = jk.current;
          if (!kk) return;
          const ek = kk => {
            var ek, Ck, Xk, Sk, Tk;
            const wk = null === (ek = (Ck = kk.target).closest) || void 0 === ek ? void 0 : ek.call(Ck, ".DocsCopyButton");
            if (!wk) return;
            kk.preventDefault(), kk.stopPropagation();
            const ik = null !== (Xk = null === (Sk = wk.parentElement) || void 0 === Sk || null === (Tk = Sk.querySelector("code")) || void 0 === Tk ? void 0 : Tk.textContent) && void 0 !== Xk ? Xk : "";
            (0, Vk.k)(ik.trimEnd()).then((() => {
              wk.classList.add("Copied"), setTimeout((() => {
                wk.classList.remove("Copied")
              }), 1500)
            })).catch((kk => {
              console.warn("Could not copy documentation code", kk)
            }))
          };
          return kk.addEventListener("click", ek, !0), () => {
            kk.removeEventListener("click", ek, !0)
          }
        }), []);
        const [oe, Te] = (0, Xk.useState)(0);
        (0, Xk.useEffect)((() => {
          if (!Fk || !jk.current) return void Te(0);
          const kk = jk.current.querySelectorAll(".DocsHighlight").length;
          Te(kk)
        }), [Fk, Se]), (0, Xk.useEffect)((() => {
          if (null === Ek || !jk.current) return;
          sk(null);
          const kk = jk.current.querySelectorAll(".DocsHighlight");
          if (0 === kk.length) return;
          const ek = Math.min(Ek, kk.length - 1);
          Dk(ek), kk.forEach((kk => {
            kk.classList.remove("DocsHighlightActive")
          })), kk[ek].classList.add("DocsHighlightActive"), kk[ek].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [Ek, Se]);
        const we = (0, Xk.useCallback)((kk => {
            if (!jk.current) return;
            const ek = jk.current.querySelectorAll(".DocsHighlight");
            if (0 === ek.length) return;
            const Ck = (hk + kk + ek.length) % ek.length;
            Dk(Ck), sk(Ck)
          }), [hk]),
          ie = (0, Xk.useCallback)((kk => {
            var ek;
            const Ck = null === (ek = pk[kk]) || void 0 === ek ? void 0 : ek.tabStep;
            Ck && Ck === Ok && (0, lk.f)(Ck), kk !== bk ? (tk(!0), rk(kk), Dk(0), jk.current && (jk.current.scrollTop = 0), Fk && sk(0)) : tk(!Ik)
          }), [Fk, bk, Ik, Ok]),
          Ge = (0, Xk.useCallback)((kk => {
            var ek;
            const Ck = Array.from((null === (ek = jk.current) || void 0 === ek ? void 0 : ek.querySelectorAll(".DocsH2, .DocsH3")) || []).find((ek => {
              var Ck;
              return null === (Ck = ek.textContent) || void 0 === Ck ? void 0 : Ck.includes(kk)
            }));
            Ck && Ck.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [jk]),
          Ve = (0, Xk.useCallback)((kk => {
            var ek, Ck;
            const Xk = null !== (ek = null === (Ck = Mk.current) || void 0 === Ck ? void 0 : Ck.clientWidth) && void 0 !== ek ? ek : window.innerWidth,
              Sk = Math.max(120, Xk - 200);
            return Math.min(Math.max(kk, 120), Sk)
          }), []),
          Ye = (0, Xk.useCallback)((() => {
            var kk;
            vk.current && (vk.current = !1, null === (kk = Mk.current) || void 0 === kk || kk.classList.remove("DocsSidebarResizing"))
          }), []),
          de = (0, Xk.useCallback)((kk => {
            var ek;
            kk.preventDefault(), vk.current = !0, null === (ek = Mk.current) || void 0 === ek || ek.classList.add("DocsSidebarResizing")
          }), []);
        (0, Xk.useEffect)((() => {
          const kk = Mk.current,
            ek = kk => {
              if (!vk.current || !Mk.current) return;
              const ek = Mk.current.getBoundingClientRect().left;
              Hk(Ve(kk.clientX - ek))
            };
          return window.addEventListener("mousemove", ek), window.addEventListener("mouseup", Ye), () => {
            window.removeEventListener("mousemove", ek), window.removeEventListener("mouseup", Ye), null === kk || void 0 === kk || kk.classList.remove("DocsSidebarResizing")
          }
        }), [Ve, Ye]);
        const ue = (0, Xk.useCallback)((kk => {
          if (kk) {
            const [ek, Ck] = kk.slice(1).split("-");
            Ck && (mk.current = {
              docId: ek,
              subsection: Ck
            }), ek && ie(ek)
          }
        }), [ie]);
        (0, Xk.useEffect)((() => {
          const kk = mk.current;
          kk && bk === kk.docId && (setTimeout((() => {
            Ge(kk.subsection)
          }), 0), mk.current = null)
        })), (0, Xk.useEffect)((() => {
          if (!jk.current) return;
          jk.current.querySelectorAll("a.DocsAnchor").forEach((kk => {
            kk.addEventListener("click", (ek => {
              ek.preventDefault(), ue(kk.dataset.id)
            }))
          }))
        }), [bk, ue]);
        const Ke = Object.values(pk).find((kk => (null === kk || void 0 === kk ? void 0 : kk.pageStep) === Ok));
        return (0, Jk.jsx)(Rk.h, {
          tutorial: "docsOverview",
          step: null !== (nk = null === Ke || void 0 === Ke ? void 0 : Ke.pageStep) && void 0 !== nk ? nk : "docsPanel",
          text: Ce(null !== (fk = null === Ke || void 0 === Ke ? void 0 : Ke.pageText) && void 0 !== fk ? fk : "codeEditor:tutorialDocsPanel"),
          enabled: qk,
          placement: "left",
          onPrevious: Ke ? void 0 : ak,
          children: (0, Jk.jsxs)("div", {
            className: "DocsPanel",
            ref: Mk,
            children: [(0, Jk.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, Jk.jsx)("span", {
                className: "DocsPanelTitle",
                children: Ce("general:docs")
              })
            }), (0, Jk.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, Jk.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: Wk,
                  minWidth: Wk,
                  maxWidth: Wk
                },
                children: [(0, Jk.jsx)(Tk.c, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: kk => {
                    zk(kk), Dk(0), sk(0)
                  }
                }, gk), (0, Jk.jsx)("div", {
                  className: "DocsNavList",
                  children: Fk ? ke.map((kk => (0, Jk.jsxs)("div", {
                    className: ik()("DocsNavItem", "SearchResult", {
                      Active: kk.doc.id === (null === ee || void 0 === ee ? void 0 : ee.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      ie(kk.doc.id)
                    },
                    children: [(0, Jk.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [kk.doc.title, (0, Jk.jsx)("span", {
                        className: "SearchResultCount",
                        children: kk.matchCount
                      })]
                    }), (0, Jk.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: Ak(kk.snippet, Lk)
                    })]
                  }, kk.doc.id))) : Sk.d.map((kk => {
                    const ek = (0, Jk.jsxs)("div", {
                        className: ik()("DocsNavItem", {
                          Active: kk.id === (null === ee || void 0 === ee ? void 0 : ee.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          ie(kk.id)
                        },
                        children: [(0, Jk.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: kk.title
                        }), kk.subsections && kk.id === (null === ee || void 0 === ee ? void 0 : ee.id) && Ik && (0, Jk.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Jk.jsx)(yk.c, {
                            name: "angle-down"
                          })
                        }), kk.subsections && (kk.id !== (null === ee || void 0 === ee ? void 0 : ee.id) || !Ik) && (0, Jk.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, Jk.jsx)(yk.c, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      Ck = pk[kk.id];
                    return (0, Jk.jsxs)(Xk.Fragment, {
                      children: [Ck && (0, Jk.jsx)(Rk.h, {
                        tutorial: "docsOverview",
                        step: Ck.tabStep,
                        text: Ce(Ck.tabText),
                        enabled: qk,
                        placement: "left",
                        waitForClick: !0,
                        children: ek
                      }), !Ck && ek, Ik && kk.subsections && kk.id === (null === ee || void 0 === ee ? void 0 : ee.id) && kk.subsections.map((kk => (0, Jk.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          Ge(kk)
                        },
                        children: kk
                      }, kk)))]
                    }, kk.id)
                  }))
                }), (0, Jk.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, Jk.jsx)(Uk.g, {
                    tooltipInner: Ce("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, Jk.jsx)(Gk.d, {
                      className: "DocsSidebarButton",
                      onClick: Zk,
                      children: Ce("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, Jk.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: de
              }), (0, Jk.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [Fk && oe > 0 && (0, Jk.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, Jk.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [hk + 1, " / ", oe]
                  }), (0, Jk.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      we(-1)
                    },
                    children: "\u25b2"
                  }), (0, Jk.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      we(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, Jk.jsx)("div", {
                  className: "DocsContent",
                  ref: jk,
                  dangerouslySetInnerHTML: {
                    __html: Se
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