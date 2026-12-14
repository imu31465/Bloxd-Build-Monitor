export const id = 78;
export const ids = [78];
export const modules = {
  7127: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startTouchAudit: () => XT
    });
    var dT = NT(26),
      yT = NT(1538);
    const rT = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function xT(TT, wT) {
      return {
        x: Math.round(.3 * TT),
        y: Math.round(.2 * wT),
        w: Math.round(.4 * TT),
        h: Math.round(.55 * wT)
      }
    }

    function YT(TT, wT) {
      const NT = Math.max(TT.x - (wT.x + wT.w), wT.x - (TT.x + TT.w), 0),
        dT = Math.max(TT.y - (wT.y + wT.h), wT.y - (TT.y + TT.h), 0);
      return Math.hypot(NT, dT)
    }

    function GT(TT, wT) {
      const NT = Math.min(TT.x + TT.w, wT.x + wT.w) - Math.max(TT.x, wT.x),
        dT = Math.min(TT.y + TT.h, wT.y + wT.h) - Math.max(TT.y, wT.y);
      return NT > 0 && dT > 0 ? NT * dT : 0
    }

    function oT(TT, wT) {
      let NT = "ok";
      for (const dT of wT)
        if (dT.id === TT) {
          if ("error" === dT.severity) return "error";
          NT = "warn"
        } return NT
    }
    var VT = NT(2643);
    const hT = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      mT = ".TouchKeyHit.CanvasZone",
      WT = ".JumpKey, .CrouchKey, .TouchActionKey",
      BT = "touchAuditLayer",
      FT = `#${BT}, .HudPreviewInGameUi`;

    function RT(TT) {
      var wT, NT;
      const dT = [...TT.classList].slice(0, 2).map((TT => `.${TT}`)).join(""),
        yT = (null !== (wT = null !== (NT = TT.getAttribute("aria-label")) && void 0 !== NT ? NT : TT.textContent) && void 0 !== wT ? wT : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${TT.tagName.toLowerCase()}${dT}${yT?` "${yT}"`:""}`
    }

    function ST(TT) {
      const wT = Math.round(TT.left),
        NT = Math.round(TT.top);
      return {
        x: wT,
        y: NT,
        w: Math.round(TT.right) - wT,
        h: Math.round(TT.bottom) - NT
      }
    }

    function AT(TT, wT, NT) {
      if (!(0, VT.c)(TT)) return null;
      const dT = TT.getBoundingClientRect(),
        yT = dT.right <= 0 || dT.bottom <= 0 || dT.left >= wT || dT.top >= NT;
      return dT.width < 1 || dT.height < 1 || yT ? null : function(TT, wT) {
        const NT = {
          left: wT.left,
          top: wT.top,
          right: wT.right,
          bottom: wT.bottom
        };
        for (let dT = TT.parentElement; dT && dT !== document.body; dT = dT.parentElement) {
          const TT = getComputedStyle(dT);
          if ("visible" === TT.overflowX && "visible" === TT.overflowY) continue;
          const yT = dT.getBoundingClientRect();
          if ("auto" !== TT.overflowX && "scroll" !== TT.overflowX && "auto" !== TT.overflowY && "scroll" !== TT.overflowY) {
            if (NT.left = Math.max(NT.left, yT.left), NT.top = Math.max(NT.top, yT.top), NT.right = Math.min(NT.right, yT.right), NT.bottom = Math.min(NT.bottom, yT.bottom), NT.right - NT.left < 1 || NT.bottom - NT.top < 1) return null
          } else if (wT.left < yT.left - 1 || wT.top < yT.top - 1 || wT.right > yT.right + 1 || wT.bottom > yT.bottom + 1) return null
        }
        return NT
      }(TT, dT)
    }

    function DT(TT, wT, NT) {
      return document.elementFromPoint(Math.min(wT - 1, Math.max(0, TT.x + TT.w / 2)), Math.min(NT - 1, Math.max(0, TT.y + TT.h / 2)))
    }

    function MT(TT, wT, NT, dT) {
      for (let yT = TT; yT && !yT.contains(wT); yT = yT.parentElement) {
        if ("none" === getComputedStyle(yT).pointerEvents) continue;
        const TT = yT.getBoundingClientRect();
        if (TT.width * TT.height > NT * dT * .5) return !0
      }
      return !1
    }

    function uT(TT) {
      const wT = document.createRange(),
        NT = [];
      for (const yT of TT.childNodes) {
        var dT;
        if (yT.nodeType === Node.TEXT_NODE && null !== (dT = yT.textContent) && void 0 !== dT && dT.trim()) {
          wT.selectNodeContents(yT);
          for (const TT of wT.getClientRects()) TT.width >= 1 && TT.height >= 1 && NT.push(ST(TT))
        }
      }
      return NT
    }
    var fT = NT(1608);
    const kT = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function XT() {
      const TT = document.createElement("div");
      TT.id = BT, TT.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const wT = document.createElement("div"),
        NT = document.createElement("pre");
      NT.id = "touchAuditReport", NT.style.cssText = "position:fixed;left:-10000px;top:0", TT.append(wT, NT), document.body.append(TT);
      let VT = "";
      (0, fT.g)("touch", (() => NT.textContent));
      const XT = () => {
        const TT = !(0, yT.r)(),
          BT = function(TT) {
            const wT = window.innerWidth,
              NT = window.innerHeight,
              dT = new Set(document.querySelectorAll(hT)),
              yT = [],
              rT = [];
            for (const hT of document.body.querySelectorAll("*")) {
              if (hT.closest(FT)) continue;
              if ([...hT.childNodes].some((TT => {
                  var wT;
                  return TT.nodeType === Node.TEXT_NODE && (null === (wT = TT.textContent) || void 0 === wT ? void 0 : wT.trim())
                })) && !hT.closest("input, textarea, select") && rT.push(hT), hT.matches(mT)) {
                yT.push(hT);
                continue
              }
              const TT = getComputedStyle(hT);
              if ("none" === TT.pointerEvents) continue;
              const wT = "pointer" === TT.cursor && (null === hT.parentElement || "pointer" !== getComputedStyle(hT.parentElement).cursor);
              (dT.has(hT) || wT) && yT.push(hT)
            }
            const xT = [],
              YT = [],
              GT = new Map,
              oT = new Map;
            for (const hT of yT) {
              const dT = AT(hT, wT, NT);
              if (!dT) continue;
              const rT = ST(dT),
                VT = DT(rT, wT, NT);
              let BT = null;
              const FT = hT.matches(mT) && VT instanceof HTMLCanvasElement;
              if (VT && !hT.contains(VT) && !FT) {
                const dT = yT.find((TT => TT !== hT && TT.contains(VT) && !TT.contains(hT)));
                if (TT && !dT || MT(VT, hT, wT, NT)) {
                  YT.push(`${RT(hT)} under ${RT(VT)}`);
                  continue
                }
                BT = RT(null !== dT && void 0 !== dT ? dT : VT)
              }
              let uT = oT.get(hT.parentElement);
              void 0 === uT && (uT = oT.size, oT.set(hT.parentElement, uT)), GT.set(hT, xT.length), xT.push({
                id: xT.length,
                label: RT(hT),
                ...rT,
                frequent: hT.matches(WT),
                parent: uT,
                ancestors: [],
                coveredBy: BT
              })
            }
            for (const [hT, mT] of GT)
              for (let TT = hT.parentElement; TT; TT = TT.parentElement) {
                const wT = GT.get(TT);
                void 0 !== wT && xT[mT].ancestors.push(wT)
              }
            const VT = [];
            for (const hT of rT) {
              if (!AT(hT, wT, NT)) continue;
              const TT = uT(hT);
              if (0 === TT.length) continue;
              const dT = DT(TT[0], wT, NT);
              if (dT && !hT.contains(dT) && !(dT instanceof HTMLCanvasElement) && MT(dT, hT, wT, NT)) continue;
              const yT = [];
              for (let wT = hT; wT; wT = wT.parentElement) {
                const TT = GT.get(wT);
                void 0 !== TT && yT.push(TT)
              }
              const rT = "currentCSSZoom" in hT ? hT.currentCSSZoom : 1,
                xT = Math.round(parseFloat(getComputedStyle(hT).fontSize) * rT * 10) / 10;
              VT.push({
                label: RT(hT),
                size: xT,
                lines: TT,
                within: yT
              })
            }
            return {
              vw: wT,
              vh: NT,
              targets: xT,
              texts: VT,
              underOverlay: YT
            }
          }(TT),
          {
            vw: XT,
            vh: UT,
            targets: lT
          } = BT,
          bT = "inGame" === dT.b.get("gameState") && !TT && XT > UT,
          gT = function(TT, wT) {
            let {
              vw: NT,
              vh: dT,
              targets: yT,
              texts: oT
            } = TT;
            const VT = [],
              hT = (TT, wT, NT, dT) => {
                VT.push({
                  rule: TT,
                  severity: wT,
                  label: NT.label,
                  id: NT.id,
                  detail: dT
                })
              },
              mT = xT(NT, dT);
            for (const xT of yT) {
              const TT = Math.min(xT.w, xT.h);
              if ((xT.x < -1 || xT.y < -1 || xT.x + xT.w > NT + 1 || xT.y + xT.h > dT + 1) && hT("off-screen", "error", xT, `${xT.w}\xd7${xT.h} at ${xT.x},${xT.y} runs off the ${NT}\xd7${dT} screen`), null !== xT.coveredBy && hT("covered", "error", xT, `a tap on its centre lands on ${xT.coveredBy}`), TT < rT.minTarget ? hT("too-small", xT.ancestors.length > 0 ? "warn" : "error", xT, `${xT.w}\xd7${xT.h}, under ${rT.minTarget} px`) : xT.frequent && TT < rT.minFrequent && hT("small-frequent", "warn", xT, `pressed constantly but ${xT.w}\xd7${xT.h}, under ${rT.minFrequent} px`), wT && xT.frequent) {
                const TT = xT.x + xT.w / 2,
                  wT = xT.y + xT.h / 2,
                  yT = Math.min(Math.hypot(TT, dT - wT), Math.hypot(NT - TT, dT - wT));
                yT > rT.reachPx && hT("out-of-reach", "warn", xT, `centre ${Math.round(yT)} px from the nearer thumb, beyond ${rT.reachPx} px`)
              }
              wT && GT(xT, mT) > 0 && hT("in-play-area", "warn", xT, "in the middle of the screen, where players look and tap to play")
            }
            for (let xT = 0; xT < yT.length; xT++)
              for (let TT = xT + 1; TT < yT.length; TT++) {
                const wT = yT[xT],
                  NT = yT[TT];
                if (wT.ancestors.includes(NT.id) || NT.ancestors.includes(wT.id)) continue;
                const dT = Math.round(YT(wT, NT)),
                  oT = wT.parent === NT.parent && (0 === dT || wT.w === NT.w && wT.h === NT.h);
                GT(wT, NT) > 1 ? (hT("overlap", "error", wT, `overlaps ${NT.label}: a tap there is ambiguous`), hT("overlap", "error", NT, `overlaps ${wT.label}: a tap there is ambiguous`)) : !oT && dT < rT.minGap && (hT("crowded", "warn", wT, `${dT} px from ${NT.label}, under ${rT.minGap} px`), hT("crowded", "warn", NT, `${dT} px from ${wT.label}, under ${rT.minGap} px`))
              }
            for (const xT of oT) {
              xT.size < rT.minText && VT.push({
                rule: "small-text",
                severity: "warn",
                label: xT.label,
                id: null,
                detail: `${xT.size} px text, under ${rT.minText} px`
              });
              for (const TT of yT) {
                const wT = xT.lines.some((wT => GT(wT, TT) > 1));
                !xT.within.includes(TT.id) && wT && hT("text-over-target", "warn", TT, `${xT.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return VT
          }(BT, bT);
        let eT = `<svg width="${XT}" height="${UT}" style="position:absolute;inset:0">`;
        if (bT) {
          for (const wT of [0, XT]) eT += `<circle cx="${wT}" cy="${UT}" r="${rT.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const TT = xT(XT, UT);
          eT += `<rect x="${TT.x}" y="${TT.y}" width="${TT.w}" height="${TT.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        wT.innerHTML = `${eT}</svg>`;
        for (const NT of lT) {
          const TT = kT[oT(NT.id, gT)],
            dT = document.createElement("div");
          dT.style.cssText = `position:absolute;left:${NT.x}px;top:${NT.y}px;width:${NT.w}px;height:${NT.h}px;box-sizing:border-box;border:2px solid ${TT}`;
          const yT = document.createElement("span");
          yT.textContent = `${NT.w}\xd7${NT.h}`, yT.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${TT};color:#000`, dT.append(yT), wT.append(dT)
        }
        const LT = gT.filter((TT => "error" === TT.severity)),
          ET = gT.filter((TT => "warn" === TT.severity)),
          iT = lT.map((TT => Math.min(TT.w, TT.h))),
          cT = `touch audit ${XT}\xd7${UT}${bT?", game HUD":""}: ${lT.length} targets${iT.length>0?`, smallest ${Math.min(...iT)} px`:""}, ${LT.length} errors, ${ET.length} warnings`;
        NT.textContent = [cT, ...[...LT, ...ET].map((TT => `${TT.severity} ${TT.rule}: ${TT.label}: ${TT.detail}`)), ...BT.underOverlay.map((TT => `left out: ${TT}`)), "targets:", ...lT.map((TT => `${TT.label} ${TT.w}\xd7${TT.h} at ${TT.x},${TT.y}${TT.frequent?" (frequent)":""}`))].join("\n"), cT !== VT && (VT = cT, (0, fT.h)("touch", cT))
      };
      XT(), setInterval(XT, 2e3)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);