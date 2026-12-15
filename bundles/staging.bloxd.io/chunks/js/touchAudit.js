export const id = 81;
export const ids = [81];
export const modules = {
  7395: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startTouchAudit: () => ID
    });
    var kD = FD(18),
      sD = FD(1564);
    const UD = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function xD(DD, JD) {
      return {
        x: Math.round(.3 * DD),
        y: Math.round(.2 * JD),
        w: Math.round(.4 * DD),
        h: Math.round(.55 * JD)
      }
    }

    function dD(DD, JD) {
      const FD = Math.max(DD.x - (JD.x + JD.w), JD.x - (DD.x + DD.w), 0),
        kD = Math.max(DD.y - (JD.y + JD.h), JD.y - (DD.y + DD.h), 0);
      return Math.hypot(FD, kD)
    }

    function uD(DD, JD) {
      const FD = Math.min(DD.x + DD.w, JD.x + JD.w) - Math.max(DD.x, JD.x),
        kD = Math.min(DD.y + DD.h, JD.y + JD.h) - Math.max(DD.y, JD.y);
      return FD > 0 && kD > 0 ? FD * kD : 0
    }

    function pD(DD, JD) {
      let FD = "ok";
      for (const kD of JD)
        if (kD.id === DD) {
          if ("error" === kD.severity) return "error";
          FD = "warn"
        } return FD
    }
    var zD = FD(2836);
    const jD = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      tD = ".TouchKeyHit.CanvasZone",
      eD = ".JumpKey, .CrouchKey, .TouchActionKey",
      yD = "touchAuditLayer",
      hD = `#${yD}, .HudPreviewInGameUi`;

    function rD(DD) {
      var JD, FD;
      const kD = [...DD.classList].slice(0, 2).map((DD => `.${DD}`)).join(""),
        sD = (null !== (JD = null !== (FD = DD.getAttribute("aria-label")) && void 0 !== FD ? FD : DD.textContent) && void 0 !== JD ? JD : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${DD.tagName.toLowerCase()}${kD}${sD?` "${sD}"`:""}`
    }

    function GD(DD) {
      const JD = Math.round(DD.left),
        FD = Math.round(DD.top);
      return {
        x: JD,
        y: FD,
        w: Math.round(DD.right) - JD,
        h: Math.round(DD.bottom) - FD
      }
    }

    function BD(DD, JD, FD) {
      if (!(0, zD.d)(DD)) return null;
      const kD = DD.getBoundingClientRect(),
        sD = kD.right <= 0 || kD.bottom <= 0 || kD.left >= JD || kD.top >= FD;
      return kD.width < 1 || kD.height < 1 || sD ? null : function(DD, JD) {
        const FD = {
          left: JD.left,
          top: JD.top,
          right: JD.right,
          bottom: JD.bottom
        };
        for (let kD = DD.parentElement; kD && kD !== document.body; kD = kD.parentElement) {
          const DD = getComputedStyle(kD);
          if ("visible" === DD.overflowX && "visible" === DD.overflowY) continue;
          const sD = kD.getBoundingClientRect();
          if ("auto" !== DD.overflowX && "scroll" !== DD.overflowX && "auto" !== DD.overflowY && "scroll" !== DD.overflowY) {
            if (FD.left = Math.max(FD.left, sD.left), FD.top = Math.max(FD.top, sD.top), FD.right = Math.min(FD.right, sD.right), FD.bottom = Math.min(FD.bottom, sD.bottom), FD.right - FD.left < 1 || FD.bottom - FD.top < 1) return null
          } else if (JD.left < sD.left - 1 || JD.top < sD.top - 1 || JD.right > sD.right + 1 || JD.bottom > sD.bottom + 1) return null
        }
        return FD
      }(DD, kD)
    }

    function LD(DD, JD, FD) {
      return document.elementFromPoint(Math.min(JD - 1, Math.max(0, DD.x + DD.w / 2)), Math.min(FD - 1, Math.max(0, DD.y + DD.h / 2)))
    }

    function SD(DD, JD, FD, kD) {
      for (let sD = DD; sD && !sD.contains(JD); sD = sD.parentElement) {
        if ("none" === getComputedStyle(sD).pointerEvents) continue;
        const DD = sD.getBoundingClientRect();
        if (DD.width * DD.height > FD * kD * .5) return !0
      }
      return !1
    }

    function fD(DD) {
      const JD = document.createRange(),
        FD = [];
      for (const sD of DD.childNodes) {
        var kD;
        if (sD.nodeType === Node.TEXT_NODE && null !== (kD = sD.textContent) && void 0 !== kD && kD.trim()) {
          JD.selectNodeContents(sD);
          for (const DD of JD.getClientRects()) DD.width >= 1 && DD.height >= 1 && FD.push(GD(DD))
        }
      }
      return FD
    }
    var nD = FD(1633);
    const qD = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function ID() {
      const DD = document.createElement("div");
      DD.id = yD, DD.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const JD = document.createElement("div"),
        FD = document.createElement("pre");
      FD.id = "touchAuditReport", FD.style.cssText = "position:fixed;left:-10000px;top:0", DD.append(JD, FD), document.body.append(DD);
      let zD = "";
      (0, nD.e)("touch", (() => FD.textContent));
      const ID = () => {
        const DD = !(0, sD.B)(),
          yD = function(DD) {
            const JD = window.innerWidth,
              FD = window.innerHeight,
              kD = new Set(document.querySelectorAll(jD)),
              sD = [],
              UD = [];
            for (const jD of document.body.querySelectorAll("*")) {
              if (jD.closest(hD)) continue;
              if ([...jD.childNodes].some((DD => {
                  var JD;
                  return DD.nodeType === Node.TEXT_NODE && (null === (JD = DD.textContent) || void 0 === JD ? void 0 : JD.trim())
                })) && !jD.closest("input, textarea, select") && UD.push(jD), jD.matches(tD)) {
                sD.push(jD);
                continue
              }
              const DD = getComputedStyle(jD);
              if ("none" === DD.pointerEvents) continue;
              const JD = "pointer" === DD.cursor && (null === jD.parentElement || "pointer" !== getComputedStyle(jD.parentElement).cursor);
              (kD.has(jD) || JD) && sD.push(jD)
            }
            const xD = [],
              dD = [],
              uD = new Map,
              pD = new Map;
            for (const jD of sD) {
              const kD = BD(jD, JD, FD);
              if (!kD) continue;
              const UD = GD(kD),
                zD = LD(UD, JD, FD);
              let yD = null;
              const hD = jD.matches(tD) && zD instanceof HTMLCanvasElement;
              if (zD && !jD.contains(zD) && !hD) {
                const kD = sD.find((DD => DD !== jD && DD.contains(zD) && !DD.contains(jD)));
                if (DD && !kD || SD(zD, jD, JD, FD)) {
                  dD.push(`${rD(jD)} under ${rD(zD)}`);
                  continue
                }
                yD = rD(null !== kD && void 0 !== kD ? kD : zD)
              }
              let fD = pD.get(jD.parentElement);
              void 0 === fD && (fD = pD.size, pD.set(jD.parentElement, fD)), uD.set(jD, xD.length), xD.push({
                id: xD.length,
                label: rD(jD),
                ...UD,
                frequent: jD.matches(eD),
                parent: fD,
                ancestors: [],
                coveredBy: yD
              })
            }
            for (const [jD, tD] of uD)
              for (let DD = jD.parentElement; DD; DD = DD.parentElement) {
                const JD = uD.get(DD);
                void 0 !== JD && xD[tD].ancestors.push(JD)
              }
            const zD = [];
            for (const jD of UD) {
              if (!BD(jD, JD, FD)) continue;
              const DD = fD(jD);
              if (0 === DD.length) continue;
              const kD = LD(DD[0], JD, FD);
              if (kD && !jD.contains(kD) && !(kD instanceof HTMLCanvasElement) && SD(kD, jD, JD, FD)) continue;
              const sD = [];
              for (let JD = jD; JD; JD = JD.parentElement) {
                const DD = uD.get(JD);
                void 0 !== DD && sD.push(DD)
              }
              const UD = "currentCSSZoom" in jD ? jD.currentCSSZoom : 1,
                xD = Math.round(parseFloat(getComputedStyle(jD).fontSize) * UD * 10) / 10;
              zD.push({
                label: rD(jD),
                size: xD,
                lines: DD,
                within: sD
              })
            }
            return {
              vw: JD,
              vh: FD,
              targets: xD,
              texts: zD,
              underOverlay: dD
            }
          }(DD),
          {
            vw: ID,
            vh: cD,
            targets: CD
          } = yD,
          ZD = "inGame" === kD.e.get("gameState") && !DD && ID > cD,
          VD = function(DD, JD) {
            let {
              vw: FD,
              vh: kD,
              targets: sD,
              texts: pD
            } = DD;
            const zD = [],
              jD = (DD, JD, FD, kD) => {
                zD.push({
                  rule: DD,
                  severity: JD,
                  label: FD.label,
                  id: FD.id,
                  detail: kD
                })
              },
              tD = xD(FD, kD);
            for (const xD of sD) {
              const DD = Math.min(xD.w, xD.h);
              if ((xD.x < -1 || xD.y < -1 || xD.x + xD.w > FD + 1 || xD.y + xD.h > kD + 1) && jD("off-screen", "error", xD, `${xD.w}\xd7${xD.h} at ${xD.x},${xD.y} runs off the ${FD}\xd7${kD} screen`), null !== xD.coveredBy && jD("covered", "error", xD, `a tap on its centre lands on ${xD.coveredBy}`), DD < UD.minTarget ? jD("too-small", xD.ancestors.length > 0 ? "warn" : "error", xD, `${xD.w}\xd7${xD.h}, under ${UD.minTarget} px`) : xD.frequent && DD < UD.minFrequent && jD("small-frequent", "warn", xD, `pressed constantly but ${xD.w}\xd7${xD.h}, under ${UD.minFrequent} px`), JD && xD.frequent) {
                const DD = xD.x + xD.w / 2,
                  JD = xD.y + xD.h / 2,
                  sD = Math.min(Math.hypot(DD, kD - JD), Math.hypot(FD - DD, kD - JD));
                sD > UD.reachPx && jD("out-of-reach", "warn", xD, `centre ${Math.round(sD)} px from the nearer thumb, beyond ${UD.reachPx} px`)
              }
              JD && uD(xD, tD) > 0 && jD("in-play-area", "warn", xD, "in the middle of the screen, where players look and tap to play")
            }
            for (let xD = 0; xD < sD.length; xD++)
              for (let DD = xD + 1; DD < sD.length; DD++) {
                const JD = sD[xD],
                  FD = sD[DD];
                if (JD.ancestors.includes(FD.id) || FD.ancestors.includes(JD.id)) continue;
                const kD = Math.round(dD(JD, FD)),
                  pD = JD.parent === FD.parent && (0 === kD || JD.w === FD.w && JD.h === FD.h);
                uD(JD, FD) > 1 ? (jD("overlap", "error", JD, `overlaps ${FD.label}: a tap there is ambiguous`), jD("overlap", "error", FD, `overlaps ${JD.label}: a tap there is ambiguous`)) : !pD && kD < UD.minGap && (jD("crowded", "warn", JD, `${kD} px from ${FD.label}, under ${UD.minGap} px`), jD("crowded", "warn", FD, `${kD} px from ${JD.label}, under ${UD.minGap} px`))
              }
            for (const xD of pD) {
              xD.size < UD.minText && zD.push({
                rule: "small-text",
                severity: "warn",
                label: xD.label,
                id: null,
                detail: `${xD.size} px text, under ${UD.minText} px`
              });
              for (const DD of sD) {
                const JD = xD.lines.some((JD => uD(JD, DD) > 1));
                !xD.within.includes(DD.id) && JD && jD("text-over-target", "warn", DD, `${xD.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return zD
          }(yD, ZD);
        let bD = `<svg width="${ID}" height="${cD}" style="position:absolute;inset:0">`;
        if (ZD) {
          for (const JD of [0, ID]) bD += `<circle cx="${JD}" cy="${cD}" r="${UD.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const DD = xD(ID, cD);
          bD += `<rect x="${DD.x}" y="${DD.y}" width="${DD.w}" height="${DD.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        JD.innerHTML = `${bD}</svg>`;
        for (const FD of CD) {
          const DD = qD[pD(FD.id, VD)],
            kD = document.createElement("div");
          kD.style.cssText = `position:absolute;left:${FD.x}px;top:${FD.y}px;width:${FD.w}px;height:${FD.h}px;box-sizing:border-box;border:2px solid ${DD}`;
          const sD = document.createElement("span");
          sD.textContent = `${FD.w}\xd7${FD.h}`, sD.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${DD};color:#000`, kD.append(sD), JD.append(kD)
        }
        const TD = VD.filter((DD => "error" === DD.severity)),
          iD = VD.filter((DD => "warn" === DD.severity)),
          mD = CD.map((DD => Math.min(DD.w, DD.h))),
          KD = `touch audit ${ID}\xd7${cD}${ZD?", game HUD":""}: ${CD.length} targets${mD.length>0?`, smallest ${Math.min(...mD)} px`:""}, ${TD.length} errors, ${iD.length} warnings`;
        FD.textContent = [KD, ...[...TD, ...iD].map((DD => `${DD.severity} ${DD.rule}: ${DD.label}: ${DD.detail}`)), ...yD.underOverlay.map((DD => `left out: ${DD}`)), "targets:", ...CD.map((DD => `${DD.label} ${DD.w}\xd7${DD.h} at ${DD.x},${DD.y}${DD.frequent?" (frequent)":""}`))].join("\n"), KD !== zD && (zD = KD, (0, nD.h)("touch", KD))
      };
      ID(), setInterval(ID, 2e3)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);