export const id = 77;
export const ids = [77];
export const modules = {
  6731: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startTouchAudit: () => hP
    });
    var AP = RP(16),
      fP = RP(1548);
    const sP = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function SP(PP, JP) {
      return {
        x: Math.round(.3 * PP),
        y: Math.round(.2 * JP),
        w: Math.round(.4 * PP),
        h: Math.round(.55 * JP)
      }
    }

    function GP(PP, JP) {
      const RP = Math.max(PP.x - (JP.x + JP.w), JP.x - (PP.x + PP.w), 0),
        AP = Math.max(PP.y - (JP.y + JP.h), JP.y - (PP.y + PP.h), 0);
      return Math.hypot(RP, AP)
    }

    function lP(PP, JP) {
      const RP = Math.min(PP.x + PP.w, JP.x + JP.w) - Math.max(PP.x, JP.x),
        AP = Math.min(PP.y + PP.h, JP.y + JP.h) - Math.max(PP.y, JP.y);
      return RP > 0 && AP > 0 ? RP * AP : 0
    }

    function wP(PP, JP) {
      let RP = "ok";
      for (const AP of JP)
        if (AP.id === PP) {
          if ("error" === AP.severity) return "error";
          RP = "warn"
        } return RP
    }
    var IP = RP(2556);
    const gP = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".HotBarArrow", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      jP = ".TouchKeyHit.CanvasZone",
      vP = ".JumpKey, .CrouchKey, .TouchActionKey",
      yP = "touchAuditLayer",
      zP = `#${yP}, .HudPreviewInGameUi`;

    function pP(PP) {
      var JP, RP;
      const AP = [...PP.classList].slice(0, 2).map((PP => `.${PP}`)).join(""),
        fP = (null !== (JP = null !== (RP = PP.getAttribute("aria-label")) && void 0 !== RP ? RP : PP.textContent) && void 0 !== JP ? JP : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${PP.tagName.toLowerCase()}${AP}${fP?` "${fP}"`:""}`
    }

    function xP(PP) {
      const JP = Math.round(PP.left),
        RP = Math.round(PP.top);
      return {
        x: JP,
        y: RP,
        w: Math.round(PP.right) - JP,
        h: Math.round(PP.bottom) - RP
      }
    }

    function LP(PP, JP, RP) {
      if (!(0, IP.e)(PP)) return null;
      const AP = PP.getBoundingClientRect(),
        fP = AP.right <= 0 || AP.bottom <= 0 || AP.left >= JP || AP.top >= RP;
      return AP.width < 1 || AP.height < 1 || fP ? null : function(PP, JP) {
        const RP = {
          left: JP.left,
          top: JP.top,
          right: JP.right,
          bottom: JP.bottom
        };
        for (let AP = PP.parentElement; AP && AP !== document.body; AP = AP.parentElement) {
          const PP = getComputedStyle(AP);
          if ("visible" === PP.overflowX && "visible" === PP.overflowY) continue;
          const fP = AP.getBoundingClientRect();
          if ("auto" !== PP.overflowX && "scroll" !== PP.overflowX && "auto" !== PP.overflowY && "scroll" !== PP.overflowY) {
            if (RP.left = Math.max(RP.left, fP.left), RP.top = Math.max(RP.top, fP.top), RP.right = Math.min(RP.right, fP.right), RP.bottom = Math.min(RP.bottom, fP.bottom), RP.right - RP.left < 1 || RP.bottom - RP.top < 1) return null
          } else if (JP.left < fP.left - 1 || JP.top < fP.top - 1 || JP.right > fP.right + 1 || JP.bottom > fP.bottom + 1) return null
        }
        return RP
      }(PP, AP)
    }

    function HP(PP, JP, RP) {
      return document.elementFromPoint(Math.min(JP - 1, Math.max(0, PP.x + PP.w / 2)), Math.min(RP - 1, Math.max(0, PP.y + PP.h / 2)))
    }

    function ZP(PP, JP, RP, AP) {
      for (let fP = PP; fP && !fP.contains(JP); fP = fP.parentElement) {
        if ("none" === getComputedStyle(fP).pointerEvents) continue;
        const PP = fP.getBoundingClientRect();
        if (PP.width * PP.height > RP * AP * .5) return !0
      }
      return !1
    }

    function nP(PP) {
      const JP = document.createRange(),
        RP = [];
      for (const fP of PP.childNodes) {
        var AP;
        if (fP.nodeType === Node.TEXT_NODE && null !== (AP = fP.textContent) && void 0 !== AP && AP.trim()) {
          JP.selectNodeContents(fP);
          for (const PP of JP.getClientRects()) PP.width >= 1 && PP.height >= 1 && RP.push(xP(PP))
        }
      }
      return RP
    }
    var DP = RP(4492);
    const TP = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function hP() {
      const PP = document.createElement("div");
      PP.id = yP, PP.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const JP = document.createElement("div"),
        RP = document.createElement("pre");
      RP.id = "touchAuditReport", RP.style.cssText = "position:fixed;left:-10000px;top:0", PP.append(JP, RP), document.body.append(PP);
      let IP = "";
      (0, DP.d)("touch", (() => RP.textContent));
      const hP = () => {
        const PP = !(0, fP.r)(),
          yP = function(PP) {
            const JP = window.innerWidth,
              RP = window.innerHeight,
              AP = new Set(document.querySelectorAll(gP)),
              fP = [],
              sP = [];
            for (const gP of document.body.querySelectorAll("*")) {
              if (gP.closest(zP)) continue;
              if ([...gP.childNodes].some((PP => {
                  var JP;
                  return PP.nodeType === Node.TEXT_NODE && (null === (JP = PP.textContent) || void 0 === JP ? void 0 : JP.trim())
                })) && !gP.closest("input, textarea, select") && sP.push(gP), gP.matches(jP)) {
                fP.push(gP);
                continue
              }
              const PP = getComputedStyle(gP);
              if ("none" === PP.pointerEvents) continue;
              const JP = "pointer" === PP.cursor && (null === gP.parentElement || "pointer" !== getComputedStyle(gP.parentElement).cursor);
              (AP.has(gP) || JP) && fP.push(gP)
            }
            const SP = [],
              GP = [],
              lP = new Map,
              wP = new Map;
            for (const gP of fP) {
              const AP = LP(gP, JP, RP);
              if (!AP) continue;
              const sP = xP(AP),
                IP = HP(sP, JP, RP);
              let yP = null;
              const zP = gP.matches(jP) && IP instanceof HTMLCanvasElement;
              if (IP && !gP.contains(IP) && !zP) {
                const AP = fP.find((PP => PP !== gP && PP.contains(IP) && !PP.contains(gP)));
                if (PP && !AP || ZP(IP, gP, JP, RP)) {
                  GP.push(`${pP(gP)} under ${pP(IP)}`);
                  continue
                }
                yP = pP(null !== AP && void 0 !== AP ? AP : IP)
              }
              let nP = wP.get(gP.parentElement);
              void 0 === nP && (nP = wP.size, wP.set(gP.parentElement, nP)), lP.set(gP, SP.length), SP.push({
                id: SP.length,
                label: pP(gP),
                ...sP,
                frequent: gP.matches(vP),
                parent: nP,
                ancestors: [],
                coveredBy: yP
              })
            }
            for (const [gP, jP] of lP)
              for (let PP = gP.parentElement; PP; PP = PP.parentElement) {
                const JP = lP.get(PP);
                void 0 !== JP && SP[jP].ancestors.push(JP)
              }
            const IP = [];
            for (const gP of sP) {
              if (!LP(gP, JP, RP)) continue;
              const PP = nP(gP);
              if (0 === PP.length) continue;
              const AP = HP(PP[0], JP, RP);
              if (AP && !gP.contains(AP) && !(AP instanceof HTMLCanvasElement) && ZP(AP, gP, JP, RP)) continue;
              const fP = [];
              for (let JP = gP; JP; JP = JP.parentElement) {
                const PP = lP.get(JP);
                void 0 !== PP && fP.push(PP)
              }
              const sP = "currentCSSZoom" in gP ? gP.currentCSSZoom : 1,
                SP = Math.round(parseFloat(getComputedStyle(gP).fontSize) * sP * 10) / 10;
              IP.push({
                label: pP(gP),
                size: SP,
                lines: PP,
                within: fP
              })
            }
            return {
              vw: JP,
              vh: RP,
              targets: SP,
              texts: IP,
              underOverlay: GP
            }
          }(PP),
          {
            vw: hP,
            vh: aP,
            targets: YP
          } = yP,
          iP = "inGame" === AP.e.get("gameState") && !PP && hP > aP,
          WP = function(PP, JP) {
            let {
              vw: RP,
              vh: AP,
              targets: fP,
              texts: wP
            } = PP;
            const IP = [],
              gP = (PP, JP, RP, AP) => {
                IP.push({
                  rule: PP,
                  severity: JP,
                  label: RP.label,
                  id: RP.id,
                  detail: AP
                })
              },
              jP = SP(RP, AP);
            for (const SP of fP) {
              const PP = Math.min(SP.w, SP.h);
              if ((SP.x < -1 || SP.y < -1 || SP.x + SP.w > RP + 1 || SP.y + SP.h > AP + 1) && gP("off-screen", "error", SP, `${SP.w}\xd7${SP.h} at ${SP.x},${SP.y} runs off the ${RP}\xd7${AP} screen`), null !== SP.coveredBy && gP("covered", "error", SP, `a tap on its centre lands on ${SP.coveredBy}`), PP < sP.minTarget ? gP("too-small", SP.ancestors.length > 0 ? "warn" : "error", SP, `${SP.w}\xd7${SP.h}, under ${sP.minTarget} px`) : SP.frequent && PP < sP.minFrequent && gP("small-frequent", "warn", SP, `pressed constantly but ${SP.w}\xd7${SP.h}, under ${sP.minFrequent} px`), JP && SP.frequent) {
                const PP = SP.x + SP.w / 2,
                  JP = SP.y + SP.h / 2,
                  fP = Math.min(Math.hypot(PP, AP - JP), Math.hypot(RP - PP, AP - JP));
                fP > sP.reachPx && gP("out-of-reach", "warn", SP, `centre ${Math.round(fP)} px from the nearer thumb, beyond ${sP.reachPx} px`)
              }
              JP && lP(SP, jP) > 0 && gP("in-play-area", "warn", SP, "in the middle of the screen, where players look and tap to play")
            }
            for (let SP = 0; SP < fP.length; SP++)
              for (let PP = SP + 1; PP < fP.length; PP++) {
                const JP = fP[SP],
                  RP = fP[PP];
                if (JP.ancestors.includes(RP.id) || RP.ancestors.includes(JP.id)) continue;
                const AP = Math.round(GP(JP, RP)),
                  wP = JP.parent === RP.parent && (0 === AP || JP.w === RP.w && JP.h === RP.h);
                lP(JP, RP) > 1 ? (gP("overlap", "error", JP, `overlaps ${RP.label}: a tap there is ambiguous`), gP("overlap", "error", RP, `overlaps ${JP.label}: a tap there is ambiguous`)) : !wP && AP < sP.minGap && (gP("crowded", "warn", JP, `${AP} px from ${RP.label}, under ${sP.minGap} px`), gP("crowded", "warn", RP, `${AP} px from ${JP.label}, under ${sP.minGap} px`))
              }
            for (const SP of wP) {
              SP.size < sP.minText && IP.push({
                rule: "small-text",
                severity: "warn",
                label: SP.label,
                id: null,
                detail: `${SP.size} px text, under ${sP.minText} px`
              });
              for (const PP of fP) {
                const JP = SP.lines.some((JP => lP(JP, PP) > 1));
                !SP.within.includes(PP.id) && JP && gP("text-over-target", "warn", PP, `${SP.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return IP
          }(yP, iP);
        let mP = `<svg width="${hP}" height="${aP}" style="position:absolute;inset:0">`;
        if (iP) {
          for (const JP of [0, hP]) mP += `<circle cx="${JP}" cy="${aP}" r="${sP.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const PP = SP(hP, aP);
          mP += `<rect x="${PP.x}" y="${PP.y}" width="${PP.w}" height="${PP.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        JP.innerHTML = `${mP}</svg>`;
        for (const RP of YP) {
          const PP = TP[wP(RP.id, WP)],
            AP = document.createElement("div");
          AP.style.cssText = `position:absolute;left:${RP.x}px;top:${RP.y}px;width:${RP.w}px;height:${RP.h}px;box-sizing:border-box;border:2px solid ${PP}`;
          const fP = document.createElement("span");
          fP.textContent = `${RP.w}\xd7${RP.h}`, fP.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${PP};color:#000`, AP.append(fP), JP.append(AP)
        }
        const OP = WP.filter((PP => "error" === PP.severity)),
          rP = WP.filter((PP => "warn" === PP.severity)),
          XP = YP.map((PP => Math.min(PP.w, PP.h))),
          oP = `touch audit ${hP}\xd7${aP}${iP?", game HUD":""}: ${YP.length} targets${XP.length>0?`, smallest ${Math.min(...XP)} px`:""}, ${OP.length} errors, ${rP.length} warnings`;
        RP.textContent = [oP, ...[...OP, ...rP].map((PP => `${PP.severity} ${PP.rule}: ${PP.label}: ${PP.detail}`)), ...yP.underOverlay.map((PP => `left out: ${PP}`)), "targets:", ...YP.map((PP => `${PP.label} ${PP.w}\xd7${PP.h} at ${PP.x},${PP.y}${PP.frequent?" (frequent)":""}`))].join("\n"), oP !== IP && (IP = oP, (0, DP.e)("touch", oP))
      };
      hP(), setInterval(hP, 2e3)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);