export const id = 83;
export const ids = [83];
export const modules = {
  7816: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startTouchAudit: () => SU
    });
    var nU = eU(15),
      FU = eU(1666),
      OU = eU(7824);

    function pU(UU, jU) {
      return {
        x: Math.round(.3 * UU),
        y: Math.round(.2 * jU),
        w: Math.round(.4 * UU),
        h: Math.round(.55 * jU)
      }
    }

    function KU(UU, jU) {
      const eU = Math.max(UU.x - (jU.x + jU.w), jU.x - (UU.x + UU.w), 0),
        nU = Math.max(UU.y - (jU.y + jU.h), jU.y - (UU.y + UU.h), 0);
      return Math.hypot(eU, nU)
    }

    function TU(UU, jU) {
      const eU = Math.min(UU.x + UU.w, jU.x + jU.w) - Math.max(UU.x, jU.x),
        nU = Math.min(UU.y + UU.h, jU.y + jU.h) - Math.max(UU.y, jU.y);
      return eU > 0 && nU > 0 ? eU * nU : 0
    }

    function wU(UU, jU) {
      let eU = "ok";
      for (const nU of jU)
        if (nU.id === UU) {
          if ("error" === nU.severity) return "error";
          eU = "warn"
        } return eU
    }
    var qU = eU(2865);
    const uU = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      AU = ".TouchKeyHit.CanvasZone",
      lU = ".JumpKey, .CrouchKey, .TouchActionKey",
      JU = "touchAuditLayer",
      WU = `#${JU}, .HudPreviewInGameUi`;

    function aU(UU) {
      var jU, eU;
      const nU = [...UU.classList].slice(0, 2).map((UU => `.${UU}`)).join(""),
        FU = (null !== (jU = null !== (eU = UU.getAttribute("aria-label")) && void 0 !== eU ? eU : UU.textContent) && void 0 !== jU ? jU : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${UU.tagName.toLowerCase()}${nU}${FU?` "${FU}"`:""}`
    }

    function zU(UU) {
      const jU = Math.round(UU.left),
        eU = Math.round(UU.top);
      return {
        x: jU,
        y: eU,
        w: Math.round(UU.right) - jU,
        h: Math.round(UU.bottom) - eU
      }
    }

    function fU(UU, jU, eU) {
      if (!(0, qU.e)(UU)) return null;
      const nU = UU.getBoundingClientRect(),
        FU = nU.right <= 0 || nU.bottom <= 0 || nU.left >= jU || nU.top >= eU;
      return nU.width < 1 || nU.height < 1 || FU ? null : function(UU, jU) {
        const eU = {
          left: jU.left,
          top: jU.top,
          right: jU.right,
          bottom: jU.bottom
        };
        for (let nU = UU.parentElement; nU && nU !== document.body; nU = nU.parentElement) {
          const UU = getComputedStyle(nU);
          if ("visible" === UU.overflowX && "visible" === UU.overflowY) continue;
          const FU = nU.getBoundingClientRect();
          if ("auto" !== UU.overflowX && "scroll" !== UU.overflowX && "auto" !== UU.overflowY && "scroll" !== UU.overflowY) {
            if (eU.left = Math.max(eU.left, FU.left), eU.top = Math.max(eU.top, FU.top), eU.right = Math.min(eU.right, FU.right), eU.bottom = Math.min(eU.bottom, FU.bottom), eU.right - eU.left < 1 || eU.bottom - eU.top < 1) return null
          } else if (jU.left < FU.left - 1 || jU.top < FU.top - 1 || jU.right > FU.right + 1 || jU.bottom > FU.bottom + 1) return null
        }
        return eU
      }(UU, nU)
    }

    function tU(UU, jU, eU) {
      return document.elementFromPoint(Math.min(jU - 1, Math.max(0, UU.x + UU.w / 2)), Math.min(eU - 1, Math.max(0, UU.y + UU.h / 2)))
    }

    function HU(UU, jU, eU, nU) {
      for (let FU = UU; FU && !FU.contains(jU); FU = FU.parentElement) {
        if ("none" === getComputedStyle(FU).pointerEvents) continue;
        const UU = FU.getBoundingClientRect();
        if (UU.width * UU.height > eU * nU * .5) return !0
      }
      return !1
    }

    function DU(UU) {
      const jU = document.createRange(),
        eU = [];
      for (const FU of UU.childNodes) {
        var nU;
        if (FU.nodeType === Node.TEXT_NODE && null !== (nU = FU.textContent) && void 0 !== nU && nU.trim()) {
          jU.selectNodeContents(FU);
          for (const UU of jU.getClientRects()) UU.width >= 1 && UU.height >= 1 && eU.push(zU(UU))
        }
      }
      return eU
    }
    var RU = eU(1731);
    const LU = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function SU() {
      const UU = document.createElement("div");
      UU.id = JU, UU.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const jU = document.createElement("div"),
        eU = document.createElement("pre");
      eU.id = "touchAuditReport", eU.style.cssText = "position:fixed;left:-10000px;top:0", UU.append(jU, eU), document.body.append(UU);
      let qU = "";
      (0, RU.g)("touch", (() => eU.textContent));
      const SU = () => {
        const UU = !(0, FU.C)(),
          JU = function(UU) {
            const jU = window.innerWidth,
              eU = window.innerHeight,
              nU = new Set(document.querySelectorAll(uU)),
              FU = [],
              OU = [];
            for (const uU of document.body.querySelectorAll("*")) {
              if (uU.closest(WU)) continue;
              if ([...uU.childNodes].some((UU => {
                  var jU;
                  return UU.nodeType === Node.TEXT_NODE && (null === (jU = UU.textContent) || void 0 === jU ? void 0 : jU.trim())
                })) && !uU.closest("input, textarea, select") && OU.push(uU), uU.matches(AU)) {
                FU.push(uU);
                continue
              }
              const UU = getComputedStyle(uU);
              if ("none" === UU.pointerEvents) continue;
              const jU = "pointer" === UU.cursor && (null === uU.parentElement || "pointer" !== getComputedStyle(uU.parentElement).cursor);
              (nU.has(uU) || jU) && FU.push(uU)
            }
            const pU = [],
              KU = [],
              TU = new Map,
              wU = new Map;
            for (const uU of FU) {
              const nU = fU(uU, jU, eU);
              if (!nU) continue;
              const OU = zU(nU),
                qU = tU(OU, jU, eU);
              let JU = null;
              const WU = uU.matches(AU) && qU instanceof HTMLCanvasElement;
              if (qU && !uU.contains(qU) && !WU) {
                const nU = FU.find((UU => UU !== uU && UU.contains(qU) && !UU.contains(uU)));
                if (UU && !nU || HU(qU, uU, jU, eU)) {
                  KU.push(`${aU(uU)} under ${aU(qU)}`);
                  continue
                }
                JU = aU(null !== nU && void 0 !== nU ? nU : qU)
              }
              let DU = wU.get(uU.parentElement);
              void 0 === DU && (DU = wU.size, wU.set(uU.parentElement, DU)), TU.set(uU, pU.length), pU.push({
                id: pU.length,
                label: aU(uU),
                ...OU,
                frequent: uU.matches(lU),
                parent: DU,
                ancestors: [],
                coveredBy: JU
              })
            }
            for (const [uU, AU] of TU)
              for (let UU = uU.parentElement; UU; UU = UU.parentElement) {
                const jU = TU.get(UU);
                void 0 !== jU && pU[AU].ancestors.push(jU)
              }
            const qU = [];
            for (const uU of OU) {
              if (!fU(uU, jU, eU)) continue;
              const UU = DU(uU);
              if (0 === UU.length) continue;
              const nU = tU(UU[0], jU, eU);
              if (nU && !uU.contains(nU) && !(nU instanceof HTMLCanvasElement) && HU(nU, uU, jU, eU)) continue;
              const FU = [];
              for (let jU = uU; jU; jU = jU.parentElement) {
                const UU = TU.get(jU);
                void 0 !== UU && FU.push(UU)
              }
              const OU = "currentCSSZoom" in uU ? uU.currentCSSZoom : 1,
                pU = Math.round(parseFloat(getComputedStyle(uU).fontSize) * OU * 10) / 10;
              qU.push({
                label: aU(uU),
                size: pU,
                lines: UU,
                within: FU
              })
            }
            return {
              vw: jU,
              vh: eU,
              targets: pU,
              texts: qU,
              underOverlay: KU
            }
          }(UU),
          {
            vw: SU,
            vh: cU,
            targets: NU
          } = JU,
          XU = "inGame" === nU.e.get("gameState") && !UU && SU > cU,
          oU = function(UU, jU) {
            let {
              vw: eU,
              vh: nU,
              targets: FU,
              texts: wU
            } = UU;
            const qU = [],
              uU = (UU, jU, eU, nU) => {
                qU.push({
                  rule: UU,
                  severity: jU,
                  label: eU.label,
                  id: eU.id,
                  detail: nU
                })
              },
              AU = pU(eU, nU);
            for (const pU of FU) {
              const UU = Math.min(pU.w, pU.h);
              if ((pU.x < -1 || pU.y < -1 || pU.x + pU.w > eU + 1 || pU.y + pU.h > nU + 1) && uU("off-screen", "error", pU, `${pU.w}\xd7${pU.h} at ${pU.x},${pU.y} runs off the ${eU}\xd7${nU} screen`), null !== pU.coveredBy && uU("covered", "error", pU, `a tap on its centre lands on ${pU.coveredBy}`), UU < OU.e.minTarget ? uU("too-small", pU.ancestors.length > 0 ? "warn" : "error", pU, `${pU.w}\xd7${pU.h}, under ${OU.e.minTarget} px`) : pU.frequent && UU < OU.e.minFrequent && uU("small-frequent", "warn", pU, `pressed constantly but ${pU.w}\xd7${pU.h}, under ${OU.e.minFrequent} px`), jU && pU.frequent) {
                const UU = pU.x + pU.w / 2,
                  jU = pU.y + pU.h / 2,
                  FU = Math.min(Math.hypot(UU, nU - jU), Math.hypot(eU - UU, nU - jU));
                FU > OU.e.reachPx && uU("out-of-reach", "warn", pU, `centre ${Math.round(FU)} px from the nearer thumb, beyond ${OU.e.reachPx} px`)
              }
              jU && TU(pU, AU) > 0 && uU("in-play-area", "warn", pU, "in the middle of the screen, where players look and tap to play")
            }
            for (let pU = 0; pU < FU.length; pU++)
              for (let UU = pU + 1; UU < FU.length; UU++) {
                const jU = FU[pU],
                  eU = FU[UU];
                if (jU.ancestors.includes(eU.id) || eU.ancestors.includes(jU.id)) continue;
                const nU = Math.round(KU(jU, eU)),
                  wU = jU.parent === eU.parent && (0 === nU || jU.w === eU.w && jU.h === eU.h);
                TU(jU, eU) > 1 ? (uU("overlap", "error", jU, `overlaps ${eU.label}: a tap there is ambiguous`), uU("overlap", "error", eU, `overlaps ${jU.label}: a tap there is ambiguous`)) : !wU && nU < OU.e.minGap && (uU("crowded", "warn", jU, `${nU} px from ${eU.label}, under ${OU.e.minGap} px`), uU("crowded", "warn", eU, `${nU} px from ${jU.label}, under ${OU.e.minGap} px`))
              }
            for (const pU of wU) {
              pU.size < OU.e.minText && qU.push({
                rule: "small-text",
                severity: "warn",
                label: pU.label,
                id: null,
                detail: `${pU.size} px text, under ${OU.e.minText} px`
              });
              for (const UU of FU) {
                const jU = pU.lines.some((jU => TU(jU, UU) > 1));
                !pU.within.includes(UU.id) && jU && uU("text-over-target", "warn", UU, `${pU.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return qU
          }(JU, XU);
        let EU = `<svg width="${SU}" height="${cU}" style="position:absolute;inset:0">`;
        if (XU) {
          for (const jU of [0, SU]) EU += `<circle cx="${jU}" cy="${cU}" r="${OU.e.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const UU = pU(SU, cU);
          EU += `<rect x="${UU.x}" y="${UU.y}" width="${UU.w}" height="${UU.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        jU.innerHTML = `${EU}</svg>`;
        for (const eU of NU) {
          const UU = LU[wU(eU.id, oU)],
            nU = document.createElement("div");
          nU.style.cssText = `position:absolute;left:${eU.x}px;top:${eU.y}px;width:${eU.w}px;height:${eU.h}px;box-sizing:border-box;border:2px solid ${UU}`;
          const FU = document.createElement("span");
          FU.textContent = `${eU.w}\xd7${eU.h}`, FU.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${UU};color:#000`, nU.append(FU), jU.append(nU)
        }
        const BU = oU.filter((UU => "error" === UU.severity)),
          ZU = oU.filter((UU => "warn" === UU.severity)),
          rU = NU.map((UU => Math.min(UU.w, UU.h))),
          YU = `touch audit ${SU}\xd7${cU}${XU?", game HUD":""}: ${NU.length} targets${rU.length>0?`, smallest ${Math.min(...rU)} px`:""}, ${BU.length} errors, ${ZU.length} warnings`;
        eU.textContent = [YU, ...[...BU, ...ZU].map((UU => `${UU.severity} ${UU.rule}: ${UU.label}: ${UU.detail}`)), ...JU.underOverlay.map((UU => `left out: ${UU}`)), "targets:", ...NU.map((UU => `${UU.label} ${UU.w}\xd7${UU.h} at ${UU.x},${UU.y}${UU.frequent?" (frequent)":""}`))].join("\n"), YU !== qU && (qU = YU, (0, RU.h)("touch", YU))
      };
      SU(), setInterval(SU, 2e3)
    }
  },
  7824: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);