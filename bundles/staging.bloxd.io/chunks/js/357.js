export const id = 357;
export const ids = [357];
export const modules = {
  54954: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => LY
    });
    var lY = bY(64),
      HY = bY(7408),
      vY = bY(2213),
      qY = bY(1391),
      BY = bY.n(qY),
      VY = bY(1900),
      yY = bY(1517),
      pY = bY(7387),
      ZY = bY(7399),
      fY = bY(7402),
      CY = bY(1418);

    function oY(YY) {
      return YY.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    }
    pY.e.registerLanguage("javascript", ZY.c), pY.e.registerLanguage("typescript", fY.d);

    function FY(YY, QY) {
      const bY = oY(YY).replace(/"/g, "&quot;");
      return `<button type="button" class="DocsCopyButton ${QY}" title="${bY}" aria-label="${bY}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-7.5"/></svg></button>`
    }

    function xY(YY, QY) {
      const bY = [],
        lY = YY.toLowerCase(),
        HY = QY.toLowerCase();
      let vY = 0;
      for (; vY < YY.length;) {
        const qY = lY.indexOf(HY, vY);
        if (-1 === qY) {
          bY.push(YY.slice(vY));
          break
        }
        qY > vY && bY.push(YY.slice(vY, qY)), bY.push((0, CY.jsx)("mark", {
          className: "DocsHighlight",
          children: YY.slice(qY, qY + QY.length)
        }, qY)), vY = qY + QY.length
      }
      return bY
    }
    var KY = bY(1813),
      eY = bY(1792),
      DY = bY(37987),
      GY = bY(37989);
    const AY = {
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
      LY = (0, lY.memo)((function(YY) {
        var QY, bY, qY, ZY, fY, LY, mY;
        let {
          popOutDocs: PY,
          hideDocs: rY,
          tutorialEnabled: jY
        } = YY;
        const [cY, hY] = (0, lY.useState)(HY.d[0].id), wY = (0, lY.useRef)(null), dY = (0, lY.useRef)(null), [gY, zY] = (0, lY.useState)(""), [iY, uY] = (0, lY.useState)(0), [OY, WY] = (0, lY.useState)(null), [tY, EY] = (0, lY.useState)(!1), [UY, NY] = (0, lY.useState)(160), IY = (0, lY.useRef)(!1), sY = (0, lY.useRef)(null), nY = (0, DY.m)("docsOverview"), [MY, aY] = (0, lY.useState)(0), XY = Object.values(AY).some((YY => (null === YY || void 0 === YY ? void 0 : YY.tabStep) === nY));
        (0, lY.useEffect)((() => {
          XY && gY.length > 0 && (zY(""), aY((YY => YY + 1)))
        }), [XY, gY]);
        const TY = gY.length > 0,
          RY = (0, lY.useMemo)((() => function(YY) {
            if (!YY) return [];
            const QY = YY.toLowerCase(),
              bY = [];
            for (const lY of HY.d) {
              const YY = lY.content.toLowerCase();
              let HY = 0,
                vY = -1,
                qY = 0,
                BY = YY.indexOf(QY, qY);
              for (; - 1 !== BY;) - 1 === vY && (vY = BY), HY++, qY = BY + QY.length, BY = YY.indexOf(QY, qY);
              if (0 === HY) continue;
              const VY = Math.max(0, vY - 40),
                yY = Math.min(lY.content.length, vY + QY.length + 40),
                pY = (VY > 0 ? "..." : "") + lY.content.slice(VY, yY).replace(/\n/g, " ") + (yY < lY.content.length ? "..." : "");
              bY.push({
                doc: lY,
                matchCount: HY,
                snippet: pY
              })
            }
            return bY.sort(((YY, QY) => QY.matchCount - YY.matchCount)), bY
          }(gY)), [gY]),
          SY = TY ? null !== (QY = null !== (bY = null === (qY = RY.find((YY => YY.doc.id === cY))) || void 0 === qY ? void 0 : qY.doc) && void 0 !== bY ? bY : null === (ZY = RY[0]) || void 0 === ZY ? void 0 : ZY.doc) && void 0 !== QY ? QY : null : null !== (fY = HY.d.find((YY => YY.id === cY))) && void 0 !== fY ? fY : HY.d[0],
          {
            t: JY
          } = (0, yY.B)(),
          kY = JY("codeEditor:copySnippet"),
          YQ = (0, lY.useMemo)((() => SY ? function(YY, QY, bY, lY) {
            let HY = QY;
            HY = HY.replace(/\r\n/g, "\n");
            const vY = [];
            HY = HY.replace(/```(\w*)\n([\s\S]*?)```/g, ((YY, QY, lY) => {
              const HY = vY.length;
              let qY = oY(lY);
              try {
                qY = pY.e.highlight(lY.trimEnd(), {
                  language: QY
                }).value
              } catch (BY) {
                console.warn("Could not highlight documentation code block", BY)
              }
              return vY.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${QY}"><code>${qY}</code></pre>${FY(bY,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${HY}\0`
            })), HY = HY.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((QY, lY, HY) => {
              const qY = vY.length,
                BY = 2 === lY.length ? HY.replace(/^ (.*) $/, "$1") : HY;
              let VY = oY(BY);
              try {
                "apiReference" !== YY && "callbacks" !== YY || (VY = pY.e.highlight(BY.trimEnd().replaceAll("\\|", "|"), {
                  language: "typescript"
                }).value)
              } catch (yY) {
                console.warn("Could not highlight documentation snippet", yY)
              }
              return vY.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${VY}</code>${FY(bY,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${qY}\0`
            })), HY = oY(HY), HY = HY.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), HY = HY.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), HY = HY.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), HY = HY.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'), HY = HY.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"), HY = HY.replace(/\[([^\]]+)\]\(([^)]+)\)/g, ((YY, QY, bY) => bY.startsWith("#") ? `<a class="DocsAnchor" data-id="${bY}">${QY}</a>` : `<a href="${bY}" target="_blank" rel="noopener noreferrer">${QY}</a>`)), HY = HY.replace(/^(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\s*\r?\n?)*)/gm, ((YY, QY, bY, lY) => `<table class="DocsTable"><thead><tr>${QY.split("|").slice(1,-1).map((YY=>`<th>${YY.trim()}</th>`)).join("")}</tr></thead><tbody>${lY.trim().split("\n").map((YY=>`<tr>${YY.split("|").slice(1,-1).map((YY=>`<td>${YY.trim()}</td>`)).join("")}</tr>`)).join("")}</tbody></table>`)), HY = HY.replace(/(?:^[ \t]*([*-])[ \t]+.+(?:\n|$))+/gm, ((YY, QY) => function(YY, QY) {
              const bY = "*" === QY,
                lY = [];
              for (const BY of YY.split("\n")) {
                const YY = BY.match(/^([ \t]*)(?:[*-])[ \t]+(.+)$/);
                YY && lY.push({
                  indent: YY[1].replace(/\t/g, "  ").length,
                  content: YY[2]
                })
              }
              let HY = "";
              const vY = [],
                qY = bY ? "ol" : "ul";
              for (const {
                  indent: BY,
                  content: VY
                }
                of lY) {
                for (; vY.length > 0 && BY < vY[vY.length - 1];) HY += `</${qY}></li>`, vY.pop();
                (0 === vY.length || BY > vY[vY.length - 1]) && (vY.length > 0 && (HY = HY.replace(/<\/li>$/, "")), HY += `<${qY} class="DocsList">`, vY.push(BY)), HY += `<li class="DocsListItem">${VY}</li>`
              }
              for (; vY.length > 0;) HY += `</${qY}>`, vY.pop(), vY.length > 0 && (HY += "</li>");
              return HY
            }(YY, QY))), HY = HY.replace(/\n{2,}/g, "\n<br/>\n");
            for (let qY = 0; qY < vY.length; qY++) HY = HY.replace(`\0PLACEHOLDER_${qY}\0`, vY[qY]);
            if (lY) {
              const YY = oY(lY).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
                QY = new RegExp(YY, "gi");
              HY = HY.replace(/([^<>]+)(?=<|$)/g, (YY => YY.replace(QY, (YY => `<mark class="DocsHighlight">${YY}</mark>`))))
            }
            return HY
          }(SY.id, SY.content, kY, TY ? gY : void 0) : ""), [SY, kY, TY, gY]);
        (0, lY.useEffect)((() => {
          const YY = dY.current;
          if (!YY) return;
          const QY = YY => {
            var QY, bY, lY, HY, vY;
            const qY = null === (QY = (bY = YY.target).closest) || void 0 === QY ? void 0 : QY.call(bY, ".DocsCopyButton");
            if (!qY) return;
            YY.preventDefault(), YY.stopPropagation();
            const BY = null !== (lY = null === (HY = qY.parentElement) || void 0 === HY || null === (vY = HY.querySelector("code")) || void 0 === vY ? void 0 : vY.textContent) && void 0 !== lY ? lY : "";
            navigator.clipboard.writeText(BY.trimEnd()).then((() => {
              qY.classList.add("Copied"), setTimeout((() => {
                qY.classList.remove("Copied")
              }), 1500)
            })).catch((YY => {
              console.warn("Could not copy documentation code", YY)
            }))
          };
          return YY.addEventListener("click", QY, !0), () => {
            YY.removeEventListener("click", QY, !0)
          }
        }), []);
        const [QQ, bQ] = (0, lY.useState)(0);
        (0, lY.useEffect)((() => {
          if (!TY || !dY.current) return void bQ(0);
          const YY = dY.current.querySelectorAll(".DocsHighlight").length;
          bQ(YY)
        }), [TY, YQ]), (0, lY.useEffect)((() => {
          if (null === OY || !dY.current) return;
          WY(null);
          const YY = dY.current.querySelectorAll(".DocsHighlight");
          if (0 === YY.length) return;
          const QY = Math.min(OY, YY.length - 1);
          uY(QY), YY.forEach((YY => {
            YY.classList.remove("DocsHighlightActive")
          })), YY[QY].classList.add("DocsHighlightActive"), YY[QY].scrollIntoView({
            block: "center",
            behavior: "smooth"
          })
        }), [OY, YQ]);
        const lQ = (0, lY.useCallback)((YY => {
            if (!dY.current) return;
            const QY = dY.current.querySelectorAll(".DocsHighlight");
            if (0 === QY.length) return;
            const bY = (iY + YY + QY.length) % QY.length;
            uY(bY), WY(bY)
          }), [iY]),
          HQ = (0, lY.useCallback)((YY => {
            var QY;
            const bY = null === (QY = AY[YY]) || void 0 === QY ? void 0 : QY.tabStep;
            bY && bY === nY && (0, GY.h)(bY), YY !== cY ? (EY(!0), hY(YY), uY(0), dY.current && (dY.current.scrollTop = 0), TY && WY(0)) : EY(!tY)
          }), [TY, cY, tY, nY]),
          vQ = (0, lY.useCallback)((YY => {
            var QY;
            const bY = Array.from((null === (QY = dY.current) || void 0 === QY ? void 0 : QY.querySelectorAll(".DocsH2, .DocsH3")) || []).find((QY => {
              var bY;
              return null === (bY = QY.textContent) || void 0 === bY ? void 0 : bY.includes(YY)
            }));
            bY && bY.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }), [dY]),
          qQ = (0, lY.useCallback)((YY => {
            var QY, bY;
            const lY = null !== (QY = null === (bY = wY.current) || void 0 === bY ? void 0 : bY.clientWidth) && void 0 !== QY ? QY : window.innerWidth,
              HY = Math.max(120, lY - 200);
            return Math.min(Math.max(YY, 120), HY)
          }), []),
          BQ = (0, lY.useCallback)((() => {
            var YY;
            IY.current && (IY.current = !1, null === (YY = wY.current) || void 0 === YY || YY.classList.remove("DocsSidebarResizing"))
          }), []),
          VQ = (0, lY.useCallback)((YY => {
            var QY;
            YY.preventDefault(), IY.current = !0, null === (QY = wY.current) || void 0 === QY || QY.classList.add("DocsSidebarResizing")
          }), []);
        (0, lY.useEffect)((() => {
          const YY = wY.current,
            QY = YY => {
              if (!IY.current || !wY.current) return;
              const QY = wY.current.getBoundingClientRect().left;
              NY(qQ(YY.clientX - QY))
            };
          return window.addEventListener("mousemove", QY), window.addEventListener("mouseup", BQ), () => {
            window.removeEventListener("mousemove", QY), window.removeEventListener("mouseup", BQ), null === YY || void 0 === YY || YY.classList.remove("DocsSidebarResizing")
          }
        }), [qQ, BQ]);
        const yQ = (0, lY.useCallback)((YY => {
          if (YY) {
            const [QY, bY] = YY.slice(1).split("-");
            bY && (sY.current = {
              docId: QY,
              subsection: bY
            }), QY && HQ(QY)
          }
        }), [HQ]);
        (0, lY.useEffect)((() => {
          const YY = sY.current;
          YY && cY === YY.docId && (setTimeout((() => {
            vQ(YY.subsection)
          }), 0), sY.current = null)
        })), (0, lY.useEffect)((() => {
          if (!dY.current) return;
          dY.current.querySelectorAll("a.DocsAnchor").forEach((YY => {
            YY.addEventListener("click", (QY => {
              QY.preventDefault(), yQ(YY.dataset.id)
            }))
          }))
        }), [cY, yQ]);
        const pQ = Object.values(AY).find((YY => (null === YY || void 0 === YY ? void 0 : YY.pageStep) === nY));
        return (0, CY.jsx)(DY.k, {
          tutorial: "docsOverview",
          step: null !== (LY = null === pQ || void 0 === pQ ? void 0 : pQ.pageStep) && void 0 !== LY ? LY : "docsPanel",
          text: JY(null !== (mY = null === pQ || void 0 === pQ ? void 0 : pQ.pageText) && void 0 !== mY ? mY : "codeEditor:tutorialDocsPanel"),
          enabled: jY,
          placement: "left",
          onPrevious: pQ ? void 0 : rY,
          children: (0, CY.jsxs)("div", {
            className: "DocsPanel",
            ref: wY,
            children: [(0, CY.jsx)("div", {
              className: "DocsPanelHeader",
              "data-panel-drag": !0,
              children: (0, CY.jsx)("span", {
                className: "DocsPanelTitle",
                children: JY("general:docs")
              })
            }), (0, CY.jsxs)("div", {
              className: "DocsPanelBody",
              children: [(0, CY.jsxs)("div", {
                className: "DocsSidebar",
                style: {
                  width: UY,
                  minWidth: UY,
                  maxWidth: UY
                },
                children: [(0, CY.jsx)(vY.b, {
                  className: "DocsSearch",
                  placeholderText: "\ud83d\udd0e Search docs...",
                  onValueChange: YY => {
                    zY(YY), uY(0), WY(0)
                  }
                }, MY), (0, CY.jsx)("div", {
                  className: "DocsNavList",
                  children: TY ? RY.map((YY => (0, CY.jsxs)("div", {
                    className: BY()("DocsNavItem", "SearchResult", {
                      Active: YY.doc.id === (null === SY || void 0 === SY ? void 0 : SY.id)
                    }),
                    "data-pad-focusable": !0,
                    onClick: () => {
                      HQ(YY.doc.id)
                    },
                    children: [(0, CY.jsxs)("div", {
                      className: "SearchResultTitle",
                      children: [YY.doc.title, (0, CY.jsx)("span", {
                        className: "SearchResultCount",
                        children: YY.matchCount
                      })]
                    }), (0, CY.jsx)("div", {
                      className: "SearchResultSnippet",
                      children: xY(YY.snippet, gY)
                    })]
                  }, YY.doc.id))) : HY.d.map((YY => {
                    const QY = (0, CY.jsxs)("div", {
                        className: BY()("DocsNavItem", {
                          Active: YY.id === (null === SY || void 0 === SY ? void 0 : SY.id)
                        }),
                        "data-pad-focusable": !0,
                        onClick: () => {
                          HQ(YY.id)
                        },
                        children: [(0, CY.jsx)("span", {
                          className: "DocsNavItemTitle",
                          children: YY.title
                        }), YY.subsections && YY.id === (null === SY || void 0 === SY ? void 0 : SY.id) && tY && (0, CY.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, CY.jsx)(KY.e, {
                            name: "angle-down"
                          })
                        }), YY.subsections && (YY.id !== (null === SY || void 0 === SY ? void 0 : SY.id) || !tY) && (0, CY.jsx)("span", {
                          className: "DocsNavItemSubsectionArrow",
                          children: (0, CY.jsx)(KY.e, {
                            name: "angle-up"
                          })
                        })]
                      }),
                      bY = AY[YY.id];
                    return (0, CY.jsxs)(lY.Fragment, {
                      children: [bY && (0, CY.jsx)(DY.k, {
                        tutorial: "docsOverview",
                        step: bY.tabStep,
                        text: JY(bY.tabText),
                        enabled: jY,
                        placement: "left",
                        waitForClick: !0,
                        children: QY
                      }), !bY && QY, tY && YY.subsections && YY.id === (null === SY || void 0 === SY ? void 0 : SY.id) && YY.subsections.map((YY => (0, CY.jsx)("div", {
                        className: "DocsNavItem DocsSubsection",
                        "data-pad-focusable": !0,
                        onClick: () => {
                          vQ(YY)
                        },
                        children: YY
                      }, YY)))]
                    }, YY.id)
                  }))
                }), (0, CY.jsx)("div", {
                  className: "DocsSidebarButtonContainer",
                  children: (0, CY.jsx)(eY.g, {
                    tooltipInner: JY("codeEditor:popOutDocsTooltip"),
                    placement: "top",
                    children: (0, CY.jsx)(VY.e, {
                      className: "DocsSidebarButton",
                      onClick: PY,
                      children: JY("codeEditor:popOutDocs")
                    })
                  })
                })]
              }), (0, CY.jsx)("div", {
                className: "DocsSidebarResizeHandle",
                onMouseDown: VQ
              }), (0, CY.jsxs)("div", {
                className: "DocsContentWrapper",
                children: [TY && QQ > 0 && (0, CY.jsxs)("div", {
                  className: "DocsMatchNav",
                  children: [(0, CY.jsxs)("span", {
                    className: "DocsMatchNavLabel",
                    children: [iY + 1, " / ", QQ]
                  }), (0, CY.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lQ(-1)
                    },
                    children: "\u25b2"
                  }), (0, CY.jsx)("button", {
                    className: "DocsMatchNavButton",
                    onClick: () => {
                      lQ(1)
                    },
                    children: "\u25bc"
                  })]
                }), (0, CY.jsx)("div", {
                  className: "DocsContent",
                  ref: dY,
                  dangerouslySetInnerHTML: {
                    __html: YQ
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
for (const YY in modules) Object.freeze(modules[YY]);