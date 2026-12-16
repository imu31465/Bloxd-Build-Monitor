export const id = 83;
export const ids = [83];
export const modules = {
  7631: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      startTouchAudit: () => dw
    });
    var Fw = Uw(18),
      Dw = Uw(1632);
    const uw = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function jw(ww, Pw) {
      return {
        x: Math.round(.3 * ww),
        y: Math.round(.2 * Pw),
        w: Math.round(.4 * ww),
        h: Math.round(.55 * Pw)
      }
    }

    function pw(ww, Pw) {
      const Uw = Math.max(ww.x - (Pw.x + Pw.w), Pw.x - (ww.x + ww.w), 0),
        Fw = Math.max(ww.y - (Pw.y + Pw.h), Pw.y - (ww.y + ww.h), 0);
      return Math.hypot(Uw, Fw)
    }

    function ow(ww, Pw) {
      const Uw = Math.min(ww.x + ww.w, Pw.x + Pw.w) - Math.max(ww.x, Pw.x),
        Fw = Math.min(ww.y + ww.h, Pw.y + Pw.h) - Math.max(ww.y, Pw.y);
      return Uw > 0 && Fw > 0 ? Uw * Fw : 0
    }

    function Lw(ww, Pw) {
      let Uw = "ok";
      for (const Fw of Pw)
        if (Fw.id === ww) {
          if ("error" === Fw.severity) return "error";
          Uw = "warn"
        } return Uw
    }
    var Kw = Uw(2799);
    const tw = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      ew = ".TouchKeyHit.CanvasZone",
      Qw = ".JumpKey, .CrouchKey, .TouchActionKey",
      hw = "touchAuditLayer",
      Ew = `#${hw}, .HudPreviewInGameUi`;

    function Zw(ww) {
      var Pw, Uw;
      const Fw = [...ww.classList].slice(0, 2).map((ww => `.${ww}`)).join(""),
        Dw = (null !== (Pw = null !== (Uw = ww.getAttribute("aria-label")) && void 0 !== Uw ? Uw : ww.textContent) && void 0 !== Pw ? Pw : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ww.tagName.toLowerCase()}${Fw}${Dw?` "${Dw}"`:""}`
    }

    function gw(ww) {
      const Pw = Math.round(ww.left),
        Uw = Math.round(ww.top);
      return {
        x: Pw,
        y: Uw,
        w: Math.round(ww.right) - Pw,
        h: Math.round(ww.bottom) - Uw
      }
    }

    function Ww(ww, Pw, Uw) {
      if (!(0, Kw.c)(ww)) return null;
      const Fw = ww.getBoundingClientRect(),
        Dw = Fw.right <= 0 || Fw.bottom <= 0 || Fw.left >= Pw || Fw.top >= Uw;
      return Fw.width < 1 || Fw.height < 1 || Dw ? null : function(ww, Pw) {
        const Uw = {
          left: Pw.left,
          top: Pw.top,
          right: Pw.right,
          bottom: Pw.bottom
        };
        for (let Fw = ww.parentElement; Fw && Fw !== document.body; Fw = Fw.parentElement) {
          const ww = getComputedStyle(Fw);
          if ("visible" === ww.overflowX && "visible" === ww.overflowY) continue;
          const Dw = Fw.getBoundingClientRect();
          if ("auto" !== ww.overflowX && "scroll" !== ww.overflowX && "auto" !== ww.overflowY && "scroll" !== ww.overflowY) {
            if (Uw.left = Math.max(Uw.left, Dw.left), Uw.top = Math.max(Uw.top, Dw.top), Uw.right = Math.min(Uw.right, Dw.right), Uw.bottom = Math.min(Uw.bottom, Dw.bottom), Uw.right - Uw.left < 1 || Uw.bottom - Uw.top < 1) return null
          } else if (Pw.left < Dw.left - 1 || Pw.top < Dw.top - 1 || Pw.right > Dw.right + 1 || Pw.bottom > Dw.bottom + 1) return null
        }
        return Uw
      }(ww, Fw)
    }

    function nw(ww, Pw, Uw) {
      return document.elementFromPoint(Math.min(Pw - 1, Math.max(0, ww.x + ww.w / 2)), Math.min(Uw - 1, Math.max(0, ww.y + ww.h / 2)))
    }

    function sw(ww, Pw, Uw, Fw) {
      for (let Dw = ww; Dw && !Dw.contains(Pw); Dw = Dw.parentElement) {
        if ("none" === getComputedStyle(Dw).pointerEvents) continue;
        const ww = Dw.getBoundingClientRect();
        if (ww.width * ww.height > Uw * Fw * .5) return !0
      }
      return !1
    }

    function aw(ww) {
      const Pw = document.createRange(),
        Uw = [];
      for (const Dw of ww.childNodes) {
        var Fw;
        if (Dw.nodeType === Node.TEXT_NODE && null !== (Fw = Dw.textContent) && void 0 !== Fw && Fw.trim()) {
          Pw.selectNodeContents(Dw);
          for (const ww of Pw.getClientRects()) ww.width >= 1 && ww.height >= 1 && Uw.push(gw(ww))
        }
      }
      return Uw
    }
    var Aw = Uw(1691);
    const lw = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function dw() {
      const ww = document.createElement("div");
      ww.id = hw, ww.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Pw = document.createElement("div"),
        Uw = document.createElement("pre");
      Uw.id = "touchAuditReport", Uw.style.cssText = "position:fixed;left:-10000px;top:0", ww.append(Pw, Uw), document.body.append(ww);
      let Kw = "";
      (0, Aw.h)("touch", (() => Uw.textContent));
      const dw = () => {
        const ww = !(0, Dw.A)(),
          hw = function(ww) {
            const Pw = window.innerWidth,
              Uw = window.innerHeight,
              Fw = new Set(document.querySelectorAll(tw)),
              Dw = [],
              uw = [];
            for (const tw of document.body.querySelectorAll("*")) {
              if (tw.closest(Ew)) continue;
              if ([...tw.childNodes].some((ww => {
                  var Pw;
                  return ww.nodeType === Node.TEXT_NODE && (null === (Pw = ww.textContent) || void 0 === Pw ? void 0 : Pw.trim())
                })) && !tw.closest("input, textarea, select") && uw.push(tw), tw.matches(ew)) {
                Dw.push(tw);
                continue
              }
              const ww = getComputedStyle(tw);
              if ("none" === ww.pointerEvents) continue;
              const Pw = "pointer" === ww.cursor && (null === tw.parentElement || "pointer" !== getComputedStyle(tw.parentElement).cursor);
              (Fw.has(tw) || Pw) && Dw.push(tw)
            }
            const jw = [],
              pw = [],
              ow = new Map,
              Lw = new Map;
            for (const tw of Dw) {
              const Fw = Ww(tw, Pw, Uw);
              if (!Fw) continue;
              const uw = gw(Fw),
                Kw = nw(uw, Pw, Uw);
              let hw = null;
              const Ew = tw.matches(ew) && Kw instanceof HTMLCanvasElement;
              if (Kw && !tw.contains(Kw) && !Ew) {
                const Fw = Dw.find((ww => ww !== tw && ww.contains(Kw) && !ww.contains(tw)));
                if (ww && !Fw || sw(Kw, tw, Pw, Uw)) {
                  pw.push(`${Zw(tw)} under ${Zw(Kw)}`);
                  continue
                }
                hw = Zw(null !== Fw && void 0 !== Fw ? Fw : Kw)
              }
              let aw = Lw.get(tw.parentElement);
              void 0 === aw && (aw = Lw.size, Lw.set(tw.parentElement, aw)), ow.set(tw, jw.length), jw.push({
                id: jw.length,
                label: Zw(tw),
                ...uw,
                frequent: tw.matches(Qw),
                parent: aw,
                ancestors: [],
                coveredBy: hw
              })
            }
            for (const [tw, ew] of ow)
              for (let ww = tw.parentElement; ww; ww = ww.parentElement) {
                const Pw = ow.get(ww);
                void 0 !== Pw && jw[ew].ancestors.push(Pw)
              }
            const Kw = [];
            for (const tw of uw) {
              if (!Ww(tw, Pw, Uw)) continue;
              const ww = aw(tw);
              if (0 === ww.length) continue;
              const Fw = nw(ww[0], Pw, Uw);
              if (Fw && !tw.contains(Fw) && !(Fw instanceof HTMLCanvasElement) && sw(Fw, tw, Pw, Uw)) continue;
              const Dw = [];
              for (let Pw = tw; Pw; Pw = Pw.parentElement) {
                const ww = ow.get(Pw);
                void 0 !== ww && Dw.push(ww)
              }
              const uw = "currentCSSZoom" in tw ? tw.currentCSSZoom : 1,
                jw = Math.round(parseFloat(getComputedStyle(tw).fontSize) * uw * 10) / 10;
              Kw.push({
                label: Zw(tw),
                size: jw,
                lines: ww,
                within: Dw
              })
            }
            return {
              vw: Pw,
              vh: Uw,
              targets: jw,
              texts: Kw,
              underOverlay: pw
            }
          }(ww),
          {
            vw: dw,
            vh: Hw,
            targets: qw
          } = hw,
          Mw = "inGame" === Fw.d.get("gameState") && !ww && dw > Hw,
          mw = function(ww, Pw) {
            let {
              vw: Uw,
              vh: Fw,
              targets: Dw,
              texts: Lw
            } = ww;
            const Kw = [],
              tw = (ww, Pw, Uw, Fw) => {
                Kw.push({
                  rule: ww,
                  severity: Pw,
                  label: Uw.label,
                  id: Uw.id,
                  detail: Fw
                })
              },
              ew = jw(Uw, Fw);
            for (const jw of Dw) {
              const ww = Math.min(jw.w, jw.h);
              if ((jw.x < -1 || jw.y < -1 || jw.x + jw.w > Uw + 1 || jw.y + jw.h > Fw + 1) && tw("off-screen", "error", jw, `${jw.w}\xd7${jw.h} at ${jw.x},${jw.y} runs off the ${Uw}\xd7${Fw} screen`), null !== jw.coveredBy && tw("covered", "error", jw, `a tap on its centre lands on ${jw.coveredBy}`), ww < uw.minTarget ? tw("too-small", jw.ancestors.length > 0 ? "warn" : "error", jw, `${jw.w}\xd7${jw.h}, under ${uw.minTarget} px`) : jw.frequent && ww < uw.minFrequent && tw("small-frequent", "warn", jw, `pressed constantly but ${jw.w}\xd7${jw.h}, under ${uw.minFrequent} px`), Pw && jw.frequent) {
                const ww = jw.x + jw.w / 2,
                  Pw = jw.y + jw.h / 2,
                  Dw = Math.min(Math.hypot(ww, Fw - Pw), Math.hypot(Uw - ww, Fw - Pw));
                Dw > uw.reachPx && tw("out-of-reach", "warn", jw, `centre ${Math.round(Dw)} px from the nearer thumb, beyond ${uw.reachPx} px`)
              }
              Pw && ow(jw, ew) > 0 && tw("in-play-area", "warn", jw, "in the middle of the screen, where players look and tap to play")
            }
            for (let jw = 0; jw < Dw.length; jw++)
              for (let ww = jw + 1; ww < Dw.length; ww++) {
                const Pw = Dw[jw],
                  Uw = Dw[ww];
                if (Pw.ancestors.includes(Uw.id) || Uw.ancestors.includes(Pw.id)) continue;
                const Fw = Math.round(pw(Pw, Uw)),
                  Lw = Pw.parent === Uw.parent && (0 === Fw || Pw.w === Uw.w && Pw.h === Uw.h);
                ow(Pw, Uw) > 1 ? (tw("overlap", "error", Pw, `overlaps ${Uw.label}: a tap there is ambiguous`), tw("overlap", "error", Uw, `overlaps ${Pw.label}: a tap there is ambiguous`)) : !Lw && Fw < uw.minGap && (tw("crowded", "warn", Pw, `${Fw} px from ${Uw.label}, under ${uw.minGap} px`), tw("crowded", "warn", Uw, `${Fw} px from ${Pw.label}, under ${uw.minGap} px`))
              }
            for (const jw of Lw) {
              jw.size < uw.minText && Kw.push({
                rule: "small-text",
                severity: "warn",
                label: jw.label,
                id: null,
                detail: `${jw.size} px text, under ${uw.minText} px`
              });
              for (const ww of Dw) {
                const Pw = jw.lines.some((Pw => ow(Pw, ww) > 1));
                !jw.within.includes(ww.id) && Pw && tw("text-over-target", "warn", ww, `${jw.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Kw
          }(hw, Mw);
        let fw = `<svg width="${dw}" height="${Hw}" style="position:absolute;inset:0">`;
        if (Mw) {
          for (const Pw of [0, dw]) fw += `<circle cx="${Pw}" cy="${Hw}" r="${uw.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ww = jw(dw, Hw);
          fw += `<rect x="${ww.x}" y="${ww.y}" width="${ww.w}" height="${ww.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Pw.innerHTML = `${fw}</svg>`;
        for (const Uw of qw) {
          const ww = lw[Lw(Uw.id, mw)],
            Fw = document.createElement("div");
          Fw.style.cssText = `position:absolute;left:${Uw.x}px;top:${Uw.y}px;width:${Uw.w}px;height:${Uw.h}px;box-sizing:border-box;border:2px solid ${ww}`;
          const Dw = document.createElement("span");
          Dw.textContent = `${Uw.w}\xd7${Uw.h}`, Dw.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ww};color:#000`, Fw.append(Dw), Pw.append(Fw)
        }
        const Bw = mw.filter((ww => "error" === ww.severity)),
          zw = mw.filter((ww => "warn" === ww.severity)),
          Yw = qw.map((ww => Math.min(ww.w, ww.h))),
          Sw = `touch audit ${dw}\xd7${Hw}${Mw?", game HUD":""}: ${qw.length} targets${Yw.length>0?`, smallest ${Math.min(...Yw)} px`:""}, ${Bw.length} errors, ${zw.length} warnings`;
        Uw.textContent = [Sw, ...[...Bw, ...zw].map((ww => `${ww.severity} ${ww.rule}: ${ww.label}: ${ww.detail}`)), ...hw.underOverlay.map((ww => `left out: ${ww}`)), "targets:", ...qw.map((ww => `${ww.label} ${ww.w}\xd7${ww.h} at ${ww.x},${ww.y}${ww.frequent?" (frequent)":""}`))].join("\n"), Sw !== Kw && (Kw = Sw, (0, Aw.i)("touch", Sw))
      };
      dw(), setInterval(dw, 2e3)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);