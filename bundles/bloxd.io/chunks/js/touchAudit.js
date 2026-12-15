export const id = 78;
export const ids = [78];
export const modules = {
  7123: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startTouchAudit: () => GO
    });
    var kO = EO(21),
      LO = EO(1468);
    const zO = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function nO(OO, yO) {
      return {
        x: Math.round(.3 * OO),
        y: Math.round(.2 * yO),
        w: Math.round(.4 * OO),
        h: Math.round(.55 * yO)
      }
    }

    function dO(OO, yO) {
      const EO = Math.max(OO.x - (yO.x + yO.w), yO.x - (OO.x + OO.w), 0),
        kO = Math.max(OO.y - (yO.y + yO.h), yO.y - (OO.y + OO.h), 0);
      return Math.hypot(EO, kO)
    }

    function BO(OO, yO) {
      const EO = Math.min(OO.x + OO.w, yO.x + yO.w) - Math.max(OO.x, yO.x),
        kO = Math.min(OO.y + OO.h, yO.y + yO.h) - Math.max(OO.y, yO.y);
      return EO > 0 && kO > 0 ? EO * kO : 0
    }

    function HO(OO, yO) {
      let EO = "ok";
      for (const kO of yO)
        if (kO.id === OO) {
          if ("error" === kO.severity) return "error";
          EO = "warn"
        } return EO
    }
    var QO = EO(2586);
    const hO = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      VO = ".TouchKeyHit.CanvasZone",
      tO = ".JumpKey, .CrouchKey, .TouchActionKey",
      gO = "touchAuditLayer",
      wO = `#${gO}, .HudPreviewInGameUi`;

    function bO(OO) {
      var yO, EO;
      const kO = [...OO.classList].slice(0, 2).map((OO => `.${OO}`)).join(""),
        LO = (null !== (yO = null !== (EO = OO.getAttribute("aria-label")) && void 0 !== EO ? EO : OO.textContent) && void 0 !== yO ? yO : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${OO.tagName.toLowerCase()}${kO}${LO?` "${LO}"`:""}`
    }

    function DO(OO) {
      const yO = Math.round(OO.left),
        EO = Math.round(OO.top);
      return {
        x: yO,
        y: EO,
        w: Math.round(OO.right) - yO,
        h: Math.round(OO.bottom) - EO
      }
    }

    function UO(OO, yO, EO) {
      if (!(0, QO.e)(OO)) return null;
      const kO = OO.getBoundingClientRect(),
        LO = kO.right <= 0 || kO.bottom <= 0 || kO.left >= yO || kO.top >= EO;
      return kO.width < 1 || kO.height < 1 || LO ? null : function(OO, yO) {
        const EO = {
          left: yO.left,
          top: yO.top,
          right: yO.right,
          bottom: yO.bottom
        };
        for (let kO = OO.parentElement; kO && kO !== document.body; kO = kO.parentElement) {
          const OO = getComputedStyle(kO);
          if ("visible" === OO.overflowX && "visible" === OO.overflowY) continue;
          const LO = kO.getBoundingClientRect();
          if ("auto" !== OO.overflowX && "scroll" !== OO.overflowX && "auto" !== OO.overflowY && "scroll" !== OO.overflowY) {
            if (EO.left = Math.max(EO.left, LO.left), EO.top = Math.max(EO.top, LO.top), EO.right = Math.min(EO.right, LO.right), EO.bottom = Math.min(EO.bottom, LO.bottom), EO.right - EO.left < 1 || EO.bottom - EO.top < 1) return null
          } else if (yO.left < LO.left - 1 || yO.top < LO.top - 1 || yO.right > LO.right + 1 || yO.bottom > LO.bottom + 1) return null
        }
        return EO
      }(OO, kO)
    }

    function RO(OO, yO, EO) {
      return document.elementFromPoint(Math.min(yO - 1, Math.max(0, OO.x + OO.w / 2)), Math.min(EO - 1, Math.max(0, OO.y + OO.h / 2)))
    }

    function KO(OO, yO, EO, kO) {
      for (let LO = OO; LO && !LO.contains(yO); LO = LO.parentElement) {
        if ("none" === getComputedStyle(LO).pointerEvents) continue;
        const OO = LO.getBoundingClientRect();
        if (OO.width * OO.height > EO * kO * .5) return !0
      }
      return !1
    }

    function cO(OO) {
      const yO = document.createRange(),
        EO = [];
      for (const LO of OO.childNodes) {
        var kO;
        if (LO.nodeType === Node.TEXT_NODE && null !== (kO = LO.textContent) && void 0 !== kO && kO.trim()) {
          yO.selectNodeContents(LO);
          for (const OO of yO.getClientRects()) OO.width >= 1 && OO.height >= 1 && EO.push(DO(OO))
        }
      }
      return EO
    }
    var FO = EO(1527);
    const fO = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function GO() {
      const OO = document.createElement("div");
      OO.id = gO, OO.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const yO = document.createElement("div"),
        EO = document.createElement("pre");
      EO.id = "touchAuditReport", EO.style.cssText = "position:fixed;left:-10000px;top:0", OO.append(yO, EO), document.body.append(OO);
      let QO = "";
      (0, FO.g)("touch", (() => EO.textContent));
      const GO = () => {
        const OO = !(0, LO.F)(),
          gO = function(OO) {
            const yO = window.innerWidth,
              EO = window.innerHeight,
              kO = new Set(document.querySelectorAll(hO)),
              LO = [],
              zO = [];
            for (const hO of document.body.querySelectorAll("*")) {
              if (hO.closest(wO)) continue;
              if ([...hO.childNodes].some((OO => {
                  var yO;
                  return OO.nodeType === Node.TEXT_NODE && (null === (yO = OO.textContent) || void 0 === yO ? void 0 : yO.trim())
                })) && !hO.closest("input, textarea, select") && zO.push(hO), hO.matches(VO)) {
                LO.push(hO);
                continue
              }
              const OO = getComputedStyle(hO);
              if ("none" === OO.pointerEvents) continue;
              const yO = "pointer" === OO.cursor && (null === hO.parentElement || "pointer" !== getComputedStyle(hO.parentElement).cursor);
              (kO.has(hO) || yO) && LO.push(hO)
            }
            const nO = [],
              dO = [],
              BO = new Map,
              HO = new Map;
            for (const hO of LO) {
              const kO = UO(hO, yO, EO);
              if (!kO) continue;
              const zO = DO(kO),
                QO = RO(zO, yO, EO);
              let gO = null;
              const wO = hO.matches(VO) && QO instanceof HTMLCanvasElement;
              if (QO && !hO.contains(QO) && !wO) {
                const kO = LO.find((OO => OO !== hO && OO.contains(QO) && !OO.contains(hO)));
                if (OO && !kO || KO(QO, hO, yO, EO)) {
                  dO.push(`${bO(hO)} under ${bO(QO)}`);
                  continue
                }
                gO = bO(null !== kO && void 0 !== kO ? kO : QO)
              }
              let cO = HO.get(hO.parentElement);
              void 0 === cO && (cO = HO.size, HO.set(hO.parentElement, cO)), BO.set(hO, nO.length), nO.push({
                id: nO.length,
                label: bO(hO),
                ...zO,
                frequent: hO.matches(tO),
                parent: cO,
                ancestors: [],
                coveredBy: gO
              })
            }
            for (const [hO, VO] of BO)
              for (let OO = hO.parentElement; OO; OO = OO.parentElement) {
                const yO = BO.get(OO);
                void 0 !== yO && nO[VO].ancestors.push(yO)
              }
            const QO = [];
            for (const hO of zO) {
              if (!UO(hO, yO, EO)) continue;
              const OO = cO(hO);
              if (0 === OO.length) continue;
              const kO = RO(OO[0], yO, EO);
              if (kO && !hO.contains(kO) && !(kO instanceof HTMLCanvasElement) && KO(kO, hO, yO, EO)) continue;
              const LO = [];
              for (let yO = hO; yO; yO = yO.parentElement) {
                const OO = BO.get(yO);
                void 0 !== OO && LO.push(OO)
              }
              const zO = "currentCSSZoom" in hO ? hO.currentCSSZoom : 1,
                nO = Math.round(parseFloat(getComputedStyle(hO).fontSize) * zO * 10) / 10;
              QO.push({
                label: bO(hO),
                size: nO,
                lines: OO,
                within: LO
              })
            }
            return {
              vw: yO,
              vh: EO,
              targets: nO,
              texts: QO,
              underOverlay: dO
            }
          }(OO),
          {
            vw: GO,
            vh: ZO,
            targets: vO
          } = gO,
          JO = "inGame" === kO.e.get("gameState") && !OO && GO > ZO,
          pO = function(OO, yO) {
            let {
              vw: EO,
              vh: kO,
              targets: LO,
              texts: HO
            } = OO;
            const QO = [],
              hO = (OO, yO, EO, kO) => {
                QO.push({
                  rule: OO,
                  severity: yO,
                  label: EO.label,
                  id: EO.id,
                  detail: kO
                })
              },
              VO = nO(EO, kO);
            for (const nO of LO) {
              const OO = Math.min(nO.w, nO.h);
              if ((nO.x < -1 || nO.y < -1 || nO.x + nO.w > EO + 1 || nO.y + nO.h > kO + 1) && hO("off-screen", "error", nO, `${nO.w}\xd7${nO.h} at ${nO.x},${nO.y} runs off the ${EO}\xd7${kO} screen`), null !== nO.coveredBy && hO("covered", "error", nO, `a tap on its centre lands on ${nO.coveredBy}`), OO < zO.minTarget ? hO("too-small", nO.ancestors.length > 0 ? "warn" : "error", nO, `${nO.w}\xd7${nO.h}, under ${zO.minTarget} px`) : nO.frequent && OO < zO.minFrequent && hO("small-frequent", "warn", nO, `pressed constantly but ${nO.w}\xd7${nO.h}, under ${zO.minFrequent} px`), yO && nO.frequent) {
                const OO = nO.x + nO.w / 2,
                  yO = nO.y + nO.h / 2,
                  LO = Math.min(Math.hypot(OO, kO - yO), Math.hypot(EO - OO, kO - yO));
                LO > zO.reachPx && hO("out-of-reach", "warn", nO, `centre ${Math.round(LO)} px from the nearer thumb, beyond ${zO.reachPx} px`)
              }
              yO && BO(nO, VO) > 0 && hO("in-play-area", "warn", nO, "in the middle of the screen, where players look and tap to play")
            }
            for (let nO = 0; nO < LO.length; nO++)
              for (let OO = nO + 1; OO < LO.length; OO++) {
                const yO = LO[nO],
                  EO = LO[OO];
                if (yO.ancestors.includes(EO.id) || EO.ancestors.includes(yO.id)) continue;
                const kO = Math.round(dO(yO, EO)),
                  HO = yO.parent === EO.parent && (0 === kO || yO.w === EO.w && yO.h === EO.h);
                BO(yO, EO) > 1 ? (hO("overlap", "error", yO, `overlaps ${EO.label}: a tap there is ambiguous`), hO("overlap", "error", EO, `overlaps ${yO.label}: a tap there is ambiguous`)) : !HO && kO < zO.minGap && (hO("crowded", "warn", yO, `${kO} px from ${EO.label}, under ${zO.minGap} px`), hO("crowded", "warn", EO, `${kO} px from ${yO.label}, under ${zO.minGap} px`))
              }
            for (const nO of HO) {
              nO.size < zO.minText && QO.push({
                rule: "small-text",
                severity: "warn",
                label: nO.label,
                id: null,
                detail: `${nO.size} px text, under ${zO.minText} px`
              });
              for (const OO of LO) {
                const yO = nO.lines.some((yO => BO(yO, OO) > 1));
                !nO.within.includes(OO.id) && yO && hO("text-over-target", "warn", OO, `${nO.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return QO
          }(gO, JO);
        let mO = `<svg width="${GO}" height="${ZO}" style="position:absolute;inset:0">`;
        if (JO) {
          for (const yO of [0, GO]) mO += `<circle cx="${yO}" cy="${ZO}" r="${zO.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const OO = nO(GO, ZO);
          mO += `<rect x="${OO.x}" y="${OO.y}" width="${OO.w}" height="${OO.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        yO.innerHTML = `${mO}</svg>`;
        for (const EO of vO) {
          const OO = fO[HO(EO.id, pO)],
            kO = document.createElement("div");
          kO.style.cssText = `position:absolute;left:${EO.x}px;top:${EO.y}px;width:${EO.w}px;height:${EO.h}px;box-sizing:border-box;border:2px solid ${OO}`;
          const LO = document.createElement("span");
          LO.textContent = `${EO.w}\xd7${EO.h}`, LO.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${OO};color:#000`, kO.append(LO), yO.append(kO)
        }
        const jO = pO.filter((OO => "error" === OO.severity)),
          sO = pO.filter((OO => "warn" === OO.severity)),
          oO = vO.map((OO => Math.min(OO.w, OO.h))),
          iO = `touch audit ${GO}\xd7${ZO}${JO?", game HUD":""}: ${vO.length} targets${oO.length>0?`, smallest ${Math.min(...oO)} px`:""}, ${jO.length} errors, ${sO.length} warnings`;
        EO.textContent = [iO, ...[...jO, ...sO].map((OO => `${OO.severity} ${OO.rule}: ${OO.label}: ${OO.detail}`)), ...gO.underOverlay.map((OO => `left out: ${OO}`)), "targets:", ...vO.map((OO => `${OO.label} ${OO.w}\xd7${OO.h} at ${OO.x},${OO.y}${OO.frequent?" (frequent)":""}`))].join("\n"), iO !== QO && (QO = iO, (0, FO.j)("touch", iO))
      };
      GO(), setInterval(GO, 2e3)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);