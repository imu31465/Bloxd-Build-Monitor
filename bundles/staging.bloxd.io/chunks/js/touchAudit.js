export const id = 83;
export const ids = [83];
export const modules = {
  7700: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startTouchAudit: () => cI
    });
    var pI = iI(12),
      rI = iI(1680);
    const mI = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function EI(II, JI) {
      return {
        x: Math.round(.3 * II),
        y: Math.round(.2 * JI),
        w: Math.round(.4 * II),
        h: Math.round(.55 * JI)
      }
    }

    function gI(II, JI) {
      const iI = Math.max(II.x - (JI.x + JI.w), JI.x - (II.x + II.w), 0),
        pI = Math.max(II.y - (JI.y + JI.h), JI.y - (II.y + II.h), 0);
      return Math.hypot(iI, pI)
    }

    function wI(II, JI) {
      const iI = Math.min(II.x + II.w, JI.x + JI.w) - Math.max(II.x, JI.x),
        pI = Math.min(II.y + II.h, JI.y + JI.h) - Math.max(II.y, JI.y);
      return iI > 0 && pI > 0 ? iI * pI : 0
    }

    function MI(II, JI) {
      let iI = "ok";
      for (const pI of JI)
        if (pI.id === II) {
          if ("error" === pI.severity) return "error";
          iI = "warn"
        } return iI
    }
    var uI = iI(2836);
    const xI = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      kI = ".TouchKeyHit.CanvasZone",
      eI = ".JumpKey, .CrouchKey, .TouchActionKey",
      PI = "touchAuditLayer",
      DI = `#${PI}, .HudPreviewInGameUi`;

    function LI(II) {
      var JI, iI;
      const pI = [...II.classList].slice(0, 2).map((II => `.${II}`)).join(""),
        rI = (null !== (JI = null !== (iI = II.getAttribute("aria-label")) && void 0 !== iI ? iI : II.textContent) && void 0 !== JI ? JI : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${II.tagName.toLowerCase()}${pI}${rI?` "${rI}"`:""}`
    }

    function XI(II) {
      const JI = Math.round(II.left),
        iI = Math.round(II.top);
      return {
        x: JI,
        y: iI,
        w: Math.round(II.right) - JI,
        h: Math.round(II.bottom) - iI
      }
    }

    function HI(II, JI, iI) {
      if (!(0, uI.e)(II)) return null;
      const pI = II.getBoundingClientRect(),
        rI = pI.right <= 0 || pI.bottom <= 0 || pI.left >= JI || pI.top >= iI;
      return pI.width < 1 || pI.height < 1 || rI ? null : function(II, JI) {
        const iI = {
          left: JI.left,
          top: JI.top,
          right: JI.right,
          bottom: JI.bottom
        };
        for (let pI = II.parentElement; pI && pI !== document.body; pI = pI.parentElement) {
          const II = getComputedStyle(pI);
          if ("visible" === II.overflowX && "visible" === II.overflowY) continue;
          const rI = pI.getBoundingClientRect();
          if ("auto" !== II.overflowX && "scroll" !== II.overflowX && "auto" !== II.overflowY && "scroll" !== II.overflowY) {
            if (iI.left = Math.max(iI.left, rI.left), iI.top = Math.max(iI.top, rI.top), iI.right = Math.min(iI.right, rI.right), iI.bottom = Math.min(iI.bottom, rI.bottom), iI.right - iI.left < 1 || iI.bottom - iI.top < 1) return null
          } else if (JI.left < rI.left - 1 || JI.top < rI.top - 1 || JI.right > rI.right + 1 || JI.bottom > rI.bottom + 1) return null
        }
        return iI
      }(II, pI)
    }

    function qI(II, JI, iI) {
      return document.elementFromPoint(Math.min(JI - 1, Math.max(0, II.x + II.w / 2)), Math.min(iI - 1, Math.max(0, II.y + II.h / 2)))
    }

    function hI(II, JI, iI, pI) {
      for (let rI = II; rI && !rI.contains(JI); rI = rI.parentElement) {
        if ("none" === getComputedStyle(rI).pointerEvents) continue;
        const II = rI.getBoundingClientRect();
        if (II.width * II.height > iI * pI * .5) return !0
      }
      return !1
    }

    function ZI(II) {
      const JI = document.createRange(),
        iI = [];
      for (const rI of II.childNodes) {
        var pI;
        if (rI.nodeType === Node.TEXT_NODE && null !== (pI = rI.textContent) && void 0 !== pI && pI.trim()) {
          JI.selectNodeContents(rI);
          for (const II of JI.getClientRects()) II.width >= 1 && II.height >= 1 && iI.push(XI(II))
        }
      }
      return iI
    }
    var KI = iI(1746);
    const yI = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function cI() {
      const II = document.createElement("div");
      II.id = PI, II.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const JI = document.createElement("div"),
        iI = document.createElement("pre");
      iI.id = "touchAuditReport", iI.style.cssText = "position:fixed;left:-10000px;top:0", II.append(JI, iI), document.body.append(II);
      let uI = "";
      (0, KI.g)("touch", (() => iI.textContent));
      const cI = () => {
        const II = !(0, rI.y)(),
          PI = function(II) {
            const JI = window.innerWidth,
              iI = window.innerHeight,
              pI = new Set(document.querySelectorAll(xI)),
              rI = [],
              mI = [];
            for (const xI of document.body.querySelectorAll("*")) {
              if (xI.closest(DI)) continue;
              if ([...xI.childNodes].some((II => {
                  var JI;
                  return II.nodeType === Node.TEXT_NODE && (null === (JI = II.textContent) || void 0 === JI ? void 0 : JI.trim())
                })) && !xI.closest("input, textarea, select") && mI.push(xI), xI.matches(kI)) {
                rI.push(xI);
                continue
              }
              const II = getComputedStyle(xI);
              if ("none" === II.pointerEvents) continue;
              const JI = "pointer" === II.cursor && (null === xI.parentElement || "pointer" !== getComputedStyle(xI.parentElement).cursor);
              (pI.has(xI) || JI) && rI.push(xI)
            }
            const EI = [],
              gI = [],
              wI = new Map,
              MI = new Map;
            for (const xI of rI) {
              const pI = HI(xI, JI, iI);
              if (!pI) continue;
              const mI = XI(pI),
                uI = qI(mI, JI, iI);
              let PI = null;
              const DI = xI.matches(kI) && uI instanceof HTMLCanvasElement;
              if (uI && !xI.contains(uI) && !DI) {
                const pI = rI.find((II => II !== xI && II.contains(uI) && !II.contains(xI)));
                if (II && !pI || hI(uI, xI, JI, iI)) {
                  gI.push(`${LI(xI)} under ${LI(uI)}`);
                  continue
                }
                PI = LI(null !== pI && void 0 !== pI ? pI : uI)
              }
              let ZI = MI.get(xI.parentElement);
              void 0 === ZI && (ZI = MI.size, MI.set(xI.parentElement, ZI)), wI.set(xI, EI.length), EI.push({
                id: EI.length,
                label: LI(xI),
                ...mI,
                frequent: xI.matches(eI),
                parent: ZI,
                ancestors: [],
                coveredBy: PI
              })
            }
            for (const [xI, kI] of wI)
              for (let II = xI.parentElement; II; II = II.parentElement) {
                const JI = wI.get(II);
                void 0 !== JI && EI[kI].ancestors.push(JI)
              }
            const uI = [];
            for (const xI of mI) {
              if (!HI(xI, JI, iI)) continue;
              const II = ZI(xI);
              if (0 === II.length) continue;
              const pI = qI(II[0], JI, iI);
              if (pI && !xI.contains(pI) && !(pI instanceof HTMLCanvasElement) && hI(pI, xI, JI, iI)) continue;
              const rI = [];
              for (let JI = xI; JI; JI = JI.parentElement) {
                const II = wI.get(JI);
                void 0 !== II && rI.push(II)
              }
              const mI = "currentCSSZoom" in xI ? xI.currentCSSZoom : 1,
                EI = Math.round(parseFloat(getComputedStyle(xI).fontSize) * mI * 10) / 10;
              uI.push({
                label: LI(xI),
                size: EI,
                lines: II,
                within: rI
              })
            }
            return {
              vw: JI,
              vh: iI,
              targets: EI,
              texts: uI,
              underOverlay: gI
            }
          }(II),
          {
            vw: cI,
            vh: nI,
            targets: CI
          } = PI,
          FI = "inGame" === pI.d.get("gameState") && !II && cI > nI,
          NI = function(II, JI) {
            let {
              vw: iI,
              vh: pI,
              targets: rI,
              texts: MI
            } = II;
            const uI = [],
              xI = (II, JI, iI, pI) => {
                uI.push({
                  rule: II,
                  severity: JI,
                  label: iI.label,
                  id: iI.id,
                  detail: pI
                })
              },
              kI = EI(iI, pI);
            for (const EI of rI) {
              const II = Math.min(EI.w, EI.h);
              if ((EI.x < -1 || EI.y < -1 || EI.x + EI.w > iI + 1 || EI.y + EI.h > pI + 1) && xI("off-screen", "error", EI, `${EI.w}\xd7${EI.h} at ${EI.x},${EI.y} runs off the ${iI}\xd7${pI} screen`), null !== EI.coveredBy && xI("covered", "error", EI, `a tap on its centre lands on ${EI.coveredBy}`), II < mI.minTarget ? xI("too-small", EI.ancestors.length > 0 ? "warn" : "error", EI, `${EI.w}\xd7${EI.h}, under ${mI.minTarget} px`) : EI.frequent && II < mI.minFrequent && xI("small-frequent", "warn", EI, `pressed constantly but ${EI.w}\xd7${EI.h}, under ${mI.minFrequent} px`), JI && EI.frequent) {
                const II = EI.x + EI.w / 2,
                  JI = EI.y + EI.h / 2,
                  rI = Math.min(Math.hypot(II, pI - JI), Math.hypot(iI - II, pI - JI));
                rI > mI.reachPx && xI("out-of-reach", "warn", EI, `centre ${Math.round(rI)} px from the nearer thumb, beyond ${mI.reachPx} px`)
              }
              JI && wI(EI, kI) > 0 && xI("in-play-area", "warn", EI, "in the middle of the screen, where players look and tap to play")
            }
            for (let EI = 0; EI < rI.length; EI++)
              for (let II = EI + 1; II < rI.length; II++) {
                const JI = rI[EI],
                  iI = rI[II];
                if (JI.ancestors.includes(iI.id) || iI.ancestors.includes(JI.id)) continue;
                const pI = Math.round(gI(JI, iI)),
                  MI = JI.parent === iI.parent && (0 === pI || JI.w === iI.w && JI.h === iI.h);
                wI(JI, iI) > 1 ? (xI("overlap", "error", JI, `overlaps ${iI.label}: a tap there is ambiguous`), xI("overlap", "error", iI, `overlaps ${JI.label}: a tap there is ambiguous`)) : !MI && pI < mI.minGap && (xI("crowded", "warn", JI, `${pI} px from ${iI.label}, under ${mI.minGap} px`), xI("crowded", "warn", iI, `${pI} px from ${JI.label}, under ${mI.minGap} px`))
              }
            for (const EI of MI) {
              EI.size < mI.minText && uI.push({
                rule: "small-text",
                severity: "warn",
                label: EI.label,
                id: null,
                detail: `${EI.size} px text, under ${mI.minText} px`
              });
              for (const II of rI) {
                const JI = EI.lines.some((JI => wI(JI, II) > 1));
                !EI.within.includes(II.id) && JI && xI("text-over-target", "warn", II, `${EI.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return uI
          }(PI, FI);
        let AI = `<svg width="${cI}" height="${nI}" style="position:absolute;inset:0">`;
        if (FI) {
          for (const JI of [0, cI]) AI += `<circle cx="${JI}" cy="${nI}" r="${mI.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const II = EI(cI, nI);
          AI += `<rect x="${II.x}" y="${II.y}" width="${II.w}" height="${II.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        JI.innerHTML = `${AI}</svg>`;
        for (const iI of CI) {
          const II = yI[MI(iI.id, NI)],
            pI = document.createElement("div");
          pI.style.cssText = `position:absolute;left:${iI.x}px;top:${iI.y}px;width:${iI.w}px;height:${iI.h}px;box-sizing:border-box;border:2px solid ${II}`;
          const rI = document.createElement("span");
          rI.textContent = `${iI.w}\xd7${iI.h}`, rI.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${II};color:#000`, pI.append(rI), JI.append(pI)
        }
        const VI = NI.filter((II => "error" === II.severity)),
          bI = NI.filter((II => "warn" === II.severity)),
          WI = CI.map((II => Math.min(II.w, II.h))),
          GI = `touch audit ${cI}\xd7${nI}${FI?", game HUD":""}: ${CI.length} targets${WI.length>0?`, smallest ${Math.min(...WI)} px`:""}, ${VI.length} errors, ${bI.length} warnings`;
        iI.textContent = [GI, ...[...VI, ...bI].map((II => `${II.severity} ${II.rule}: ${II.label}: ${II.detail}`)), ...PI.underOverlay.map((II => `left out: ${II}`)), "targets:", ...CI.map((II => `${II.label} ${II.w}\xd7${II.h} at ${II.x},${II.y}${II.frequent?" (frequent)":""}`))].join("\n"), GI !== uI && (uI = GI, (0, KI.k)("touch", GI))
      };
      cI(), setInterval(cI, 2e3)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);