export const id = 78;
export const ids = [78];
export const modules = {
  7337: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startTouchAudit: () => PY
    });
    var lY = bY(16),
      HY = bY(1626);
    const vY = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function qY(YY, QY) {
      return {
        x: Math.round(.3 * YY),
        y: Math.round(.2 * QY),
        w: Math.round(.4 * YY),
        h: Math.round(.55 * QY)
      }
    }

    function BY(YY, QY) {
      const bY = Math.max(YY.x - (QY.x + QY.w), QY.x - (YY.x + YY.w), 0),
        lY = Math.max(YY.y - (QY.y + QY.h), QY.y - (YY.y + YY.h), 0);
      return Math.hypot(bY, lY)
    }

    function VY(YY, QY) {
      const bY = Math.min(YY.x + YY.w, QY.x + QY.w) - Math.max(YY.x, QY.x),
        lY = Math.min(YY.y + YY.h, QY.y + QY.h) - Math.max(YY.y, QY.y);
      return bY > 0 && lY > 0 ? bY * lY : 0
    }

    function yY(YY, QY) {
      let bY = "ok";
      for (const lY of QY)
        if (lY.id === YY) {
          if ("error" === lY.severity) return "error";
          bY = "warn"
        } return bY
    }
    var pY = bY(2688);
    const ZY = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      fY = ".TouchKeyHit.CanvasZone",
      CY = ".JumpKey, .CrouchKey, .TouchActionKey",
      oY = "touchAuditLayer",
      FY = `#${oY}, .HudPreviewInGameUi`;

    function xY(YY) {
      var QY, bY;
      const lY = [...YY.classList].slice(0, 2).map((YY => `.${YY}`)).join(""),
        HY = (null !== (QY = null !== (bY = YY.getAttribute("aria-label")) && void 0 !== bY ? bY : YY.textContent) && void 0 !== QY ? QY : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${YY.tagName.toLowerCase()}${lY}${HY?` "${HY}"`:""}`
    }

    function KY(YY) {
      const QY = Math.round(YY.left),
        bY = Math.round(YY.top);
      return {
        x: QY,
        y: bY,
        w: Math.round(YY.right) - QY,
        h: Math.round(YY.bottom) - bY
      }
    }

    function eY(YY, QY, bY) {
      if (!(0, pY.e)(YY)) return null;
      const lY = YY.getBoundingClientRect(),
        HY = lY.right <= 0 || lY.bottom <= 0 || lY.left >= QY || lY.top >= bY;
      return lY.width < 1 || lY.height < 1 || HY ? null : function(YY, QY) {
        const bY = {
          left: QY.left,
          top: QY.top,
          right: QY.right,
          bottom: QY.bottom
        };
        for (let lY = YY.parentElement; lY && lY !== document.body; lY = lY.parentElement) {
          const YY = getComputedStyle(lY);
          if ("visible" === YY.overflowX && "visible" === YY.overflowY) continue;
          const HY = lY.getBoundingClientRect();
          if ("auto" !== YY.overflowX && "scroll" !== YY.overflowX && "auto" !== YY.overflowY && "scroll" !== YY.overflowY) {
            if (bY.left = Math.max(bY.left, HY.left), bY.top = Math.max(bY.top, HY.top), bY.right = Math.min(bY.right, HY.right), bY.bottom = Math.min(bY.bottom, HY.bottom), bY.right - bY.left < 1 || bY.bottom - bY.top < 1) return null
          } else if (QY.left < HY.left - 1 || QY.top < HY.top - 1 || QY.right > HY.right + 1 || QY.bottom > HY.bottom + 1) return null
        }
        return bY
      }(YY, lY)
    }

    function DY(YY, QY, bY) {
      return document.elementFromPoint(Math.min(QY - 1, Math.max(0, YY.x + YY.w / 2)), Math.min(bY - 1, Math.max(0, YY.y + YY.h / 2)))
    }

    function GY(YY, QY, bY, lY) {
      for (let HY = YY; HY && !HY.contains(QY); HY = HY.parentElement) {
        if ("none" === getComputedStyle(HY).pointerEvents) continue;
        const YY = HY.getBoundingClientRect();
        if (YY.width * YY.height > bY * lY * .5) return !0
      }
      return !1
    }

    function AY(YY) {
      const QY = document.createRange(),
        bY = [];
      for (const HY of YY.childNodes) {
        var lY;
        if (HY.nodeType === Node.TEXT_NODE && null !== (lY = HY.textContent) && void 0 !== lY && lY.trim()) {
          QY.selectNodeContents(HY);
          for (const YY of QY.getClientRects()) YY.width >= 1 && YY.height >= 1 && bY.push(KY(YY))
        }
      }
      return bY
    }
    var LY = bY(1688);
    const mY = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function PY() {
      const YY = document.createElement("div");
      YY.id = oY, YY.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const QY = document.createElement("div"),
        bY = document.createElement("pre");
      bY.id = "touchAuditReport", bY.style.cssText = "position:fixed;left:-10000px;top:0", YY.append(QY, bY), document.body.append(YY);
      let pY = "";
      (0, LY.i)("touch", (() => bY.textContent));
      const PY = () => {
        const YY = !(0, HY.x)(),
          oY = function(YY) {
            const QY = window.innerWidth,
              bY = window.innerHeight,
              lY = new Set(document.querySelectorAll(ZY)),
              HY = [],
              vY = [];
            for (const ZY of document.body.querySelectorAll("*")) {
              if (ZY.closest(FY)) continue;
              if ([...ZY.childNodes].some((YY => {
                  var QY;
                  return YY.nodeType === Node.TEXT_NODE && (null === (QY = YY.textContent) || void 0 === QY ? void 0 : QY.trim())
                })) && !ZY.closest("input, textarea, select") && vY.push(ZY), ZY.matches(fY)) {
                HY.push(ZY);
                continue
              }
              const YY = getComputedStyle(ZY);
              if ("none" === YY.pointerEvents) continue;
              const QY = "pointer" === YY.cursor && (null === ZY.parentElement || "pointer" !== getComputedStyle(ZY.parentElement).cursor);
              (lY.has(ZY) || QY) && HY.push(ZY)
            }
            const qY = [],
              BY = [],
              VY = new Map,
              yY = new Map;
            for (const ZY of HY) {
              const lY = eY(ZY, QY, bY);
              if (!lY) continue;
              const vY = KY(lY),
                pY = DY(vY, QY, bY);
              let oY = null;
              const FY = ZY.matches(fY) && pY instanceof HTMLCanvasElement;
              if (pY && !ZY.contains(pY) && !FY) {
                const lY = HY.find((YY => YY !== ZY && YY.contains(pY) && !YY.contains(ZY)));
                if (YY && !lY || GY(pY, ZY, QY, bY)) {
                  BY.push(`${xY(ZY)} under ${xY(pY)}`);
                  continue
                }
                oY = xY(null !== lY && void 0 !== lY ? lY : pY)
              }
              let AY = yY.get(ZY.parentElement);
              void 0 === AY && (AY = yY.size, yY.set(ZY.parentElement, AY)), VY.set(ZY, qY.length), qY.push({
                id: qY.length,
                label: xY(ZY),
                ...vY,
                frequent: ZY.matches(CY),
                parent: AY,
                ancestors: [],
                coveredBy: oY
              })
            }
            for (const [ZY, fY] of VY)
              for (let YY = ZY.parentElement; YY; YY = YY.parentElement) {
                const QY = VY.get(YY);
                void 0 !== QY && qY[fY].ancestors.push(QY)
              }
            const pY = [];
            for (const ZY of vY) {
              if (!eY(ZY, QY, bY)) continue;
              const YY = AY(ZY);
              if (0 === YY.length) continue;
              const lY = DY(YY[0], QY, bY);
              if (lY && !ZY.contains(lY) && !(lY instanceof HTMLCanvasElement) && GY(lY, ZY, QY, bY)) continue;
              const HY = [];
              for (let QY = ZY; QY; QY = QY.parentElement) {
                const YY = VY.get(QY);
                void 0 !== YY && HY.push(YY)
              }
              const vY = "currentCSSZoom" in ZY ? ZY.currentCSSZoom : 1,
                qY = Math.round(parseFloat(getComputedStyle(ZY).fontSize) * vY * 10) / 10;
              pY.push({
                label: xY(ZY),
                size: qY,
                lines: YY,
                within: HY
              })
            }
            return {
              vw: QY,
              vh: bY,
              targets: qY,
              texts: pY,
              underOverlay: BY
            }
          }(YY),
          {
            vw: PY,
            vh: rY,
            targets: jY
          } = oY,
          cY = "inGame" === lY.d.get("gameState") && !YY && PY > rY,
          hY = function(YY, QY) {
            let {
              vw: bY,
              vh: lY,
              targets: HY,
              texts: yY
            } = YY;
            const pY = [],
              ZY = (YY, QY, bY, lY) => {
                pY.push({
                  rule: YY,
                  severity: QY,
                  label: bY.label,
                  id: bY.id,
                  detail: lY
                })
              },
              fY = qY(bY, lY);
            for (const qY of HY) {
              const YY = Math.min(qY.w, qY.h);
              if ((qY.x < -1 || qY.y < -1 || qY.x + qY.w > bY + 1 || qY.y + qY.h > lY + 1) && ZY("off-screen", "error", qY, `${qY.w}\xd7${qY.h} at ${qY.x},${qY.y} runs off the ${bY}\xd7${lY} screen`), null !== qY.coveredBy && ZY("covered", "error", qY, `a tap on its centre lands on ${qY.coveredBy}`), YY < vY.minTarget ? ZY("too-small", qY.ancestors.length > 0 ? "warn" : "error", qY, `${qY.w}\xd7${qY.h}, under ${vY.minTarget} px`) : qY.frequent && YY < vY.minFrequent && ZY("small-frequent", "warn", qY, `pressed constantly but ${qY.w}\xd7${qY.h}, under ${vY.minFrequent} px`), QY && qY.frequent) {
                const YY = qY.x + qY.w / 2,
                  QY = qY.y + qY.h / 2,
                  HY = Math.min(Math.hypot(YY, lY - QY), Math.hypot(bY - YY, lY - QY));
                HY > vY.reachPx && ZY("out-of-reach", "warn", qY, `centre ${Math.round(HY)} px from the nearer thumb, beyond ${vY.reachPx} px`)
              }
              QY && VY(qY, fY) > 0 && ZY("in-play-area", "warn", qY, "in the middle of the screen, where players look and tap to play")
            }
            for (let qY = 0; qY < HY.length; qY++)
              for (let YY = qY + 1; YY < HY.length; YY++) {
                const QY = HY[qY],
                  bY = HY[YY];
                if (QY.ancestors.includes(bY.id) || bY.ancestors.includes(QY.id)) continue;
                const lY = Math.round(BY(QY, bY)),
                  yY = QY.parent === bY.parent && (0 === lY || QY.w === bY.w && QY.h === bY.h);
                VY(QY, bY) > 1 ? (ZY("overlap", "error", QY, `overlaps ${bY.label}: a tap there is ambiguous`), ZY("overlap", "error", bY, `overlaps ${QY.label}: a tap there is ambiguous`)) : !yY && lY < vY.minGap && (ZY("crowded", "warn", QY, `${lY} px from ${bY.label}, under ${vY.minGap} px`), ZY("crowded", "warn", bY, `${lY} px from ${QY.label}, under ${vY.minGap} px`))
              }
            for (const qY of yY) {
              qY.size < vY.minText && pY.push({
                rule: "small-text",
                severity: "warn",
                label: qY.label,
                id: null,
                detail: `${qY.size} px text, under ${vY.minText} px`
              });
              for (const YY of HY) {
                const QY = qY.lines.some((QY => VY(QY, YY) > 1));
                !qY.within.includes(YY.id) && QY && ZY("text-over-target", "warn", YY, `${qY.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return pY
          }(oY, cY);
        let wY = `<svg width="${PY}" height="${rY}" style="position:absolute;inset:0">`;
        if (cY) {
          for (const QY of [0, PY]) wY += `<circle cx="${QY}" cy="${rY}" r="${vY.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const YY = qY(PY, rY);
          wY += `<rect x="${YY.x}" y="${YY.y}" width="${YY.w}" height="${YY.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        QY.innerHTML = `${wY}</svg>`;
        for (const bY of jY) {
          const YY = mY[yY(bY.id, hY)],
            lY = document.createElement("div");
          lY.style.cssText = `position:absolute;left:${bY.x}px;top:${bY.y}px;width:${bY.w}px;height:${bY.h}px;box-sizing:border-box;border:2px solid ${YY}`;
          const HY = document.createElement("span");
          HY.textContent = `${bY.w}\xd7${bY.h}`, HY.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${YY};color:#000`, lY.append(HY), QY.append(lY)
        }
        const dY = hY.filter((YY => "error" === YY.severity)),
          gY = hY.filter((YY => "warn" === YY.severity)),
          zY = jY.map((YY => Math.min(YY.w, YY.h))),
          iY = `touch audit ${PY}\xd7${rY}${cY?", game HUD":""}: ${jY.length} targets${zY.length>0?`, smallest ${Math.min(...zY)} px`:""}, ${dY.length} errors, ${gY.length} warnings`;
        bY.textContent = [iY, ...[...dY, ...gY].map((YY => `${YY.severity} ${YY.rule}: ${YY.label}: ${YY.detail}`)), ...oY.underOverlay.map((YY => `left out: ${YY}`)), "targets:", ...jY.map((YY => `${YY.label} ${YY.w}\xd7${YY.h} at ${YY.x},${YY.y}${YY.frequent?" (frequent)":""}`))].join("\n"), iY !== pY && (pY = iY, (0, LY.j)("touch", iY))
      };
      PY(), setInterval(PY, 2e3)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);