export const id = 83;
export const ids = [83];
export const modules = {
  7655: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      startTouchAudit: () => nk
    });
    var rk = jk(21),
      Yk = jk(1650),
      Qk = jk(7663);

    function wk(kk, Rk) {
      return {
        x: Math.round(.3 * kk),
        y: Math.round(.2 * Rk),
        w: Math.round(.4 * kk),
        h: Math.round(.55 * Rk)
      }
    }

    function Tk(kk, Rk) {
      const jk = Math.max(kk.x - (Rk.x + Rk.w), Rk.x - (kk.x + kk.w), 0),
        rk = Math.max(kk.y - (Rk.y + Rk.h), Rk.y - (kk.y + kk.h), 0);
      return Math.hypot(jk, rk)
    }

    function ck(kk, Rk) {
      const jk = Math.min(kk.x + kk.w, Rk.x + Rk.w) - Math.max(kk.x, Rk.x),
        rk = Math.min(kk.y + kk.h, Rk.y + Rk.h) - Math.max(kk.y, Rk.y);
      return jk > 0 && rk > 0 ? jk * rk : 0
    }

    function yk(kk, Rk) {
      let jk = "ok";
      for (const rk of Rk)
        if (rk.id === kk) {
          if ("error" === rk.severity) return "error";
          jk = "warn"
        } return jk
    }
    var Uk = jk(2771);
    const Ak = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Ck = ".TouchKeyHit.CanvasZone",
      Ek = ".JumpKey, .CrouchKey, .TouchActionKey",
      Gk = "touchAuditLayer",
      Lk = `#${Gk}, .HudPreviewInGameUi`;

    function Dk(kk) {
      var Rk, jk;
      const rk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
        Yk = (null !== (Rk = null !== (jk = kk.getAttribute("aria-label")) && void 0 !== jk ? jk : kk.textContent) && void 0 !== Rk ? Rk : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${kk.tagName.toLowerCase()}${rk}${Yk?` "${Yk}"`:""}`
    }

    function bk(kk) {
      const Rk = Math.round(kk.left),
        jk = Math.round(kk.top);
      return {
        x: Rk,
        y: jk,
        w: Math.round(kk.right) - Rk,
        h: Math.round(kk.bottom) - jk
      }
    }

    function Bk(kk, Rk, jk) {
      if (!(0, Uk.b)(kk)) return null;
      const rk = kk.getBoundingClientRect(),
        Yk = rk.right <= 0 || rk.bottom <= 0 || rk.left >= Rk || rk.top >= jk;
      return rk.width < 1 || rk.height < 1 || Yk ? null : function(kk, Rk) {
        const jk = {
          left: Rk.left,
          top: Rk.top,
          right: Rk.right,
          bottom: Rk.bottom
        };
        for (let rk = kk.parentElement; rk && rk !== document.body; rk = rk.parentElement) {
          const kk = getComputedStyle(rk);
          if ("visible" === kk.overflowX && "visible" === kk.overflowY) continue;
          const Yk = rk.getBoundingClientRect();
          if ("auto" !== kk.overflowX && "scroll" !== kk.overflowX && "auto" !== kk.overflowY && "scroll" !== kk.overflowY) {
            if (jk.left = Math.max(jk.left, Yk.left), jk.top = Math.max(jk.top, Yk.top), jk.right = Math.min(jk.right, Yk.right), jk.bottom = Math.min(jk.bottom, Yk.bottom), jk.right - jk.left < 1 || jk.bottom - jk.top < 1) return null
          } else if (Rk.left < Yk.left - 1 || Rk.top < Yk.top - 1 || Rk.right > Yk.right + 1 || Rk.bottom > Yk.bottom + 1) return null
        }
        return jk
      }(kk, rk)
    }

    function Ik(kk, Rk, jk) {
      return document.elementFromPoint(Math.min(Rk - 1, Math.max(0, kk.x + kk.w / 2)), Math.min(jk - 1, Math.max(0, kk.y + kk.h / 2)))
    }

    function dk(kk, Rk, jk, rk) {
      for (let Yk = kk; Yk && !Yk.contains(Rk); Yk = Yk.parentElement) {
        if ("none" === getComputedStyle(Yk).pointerEvents) continue;
        const kk = Yk.getBoundingClientRect();
        if (kk.width * kk.height > jk * rk * .5) return !0
      }
      return !1
    }

    function lk(kk) {
      const Rk = document.createRange(),
        jk = [];
      for (const Yk of kk.childNodes) {
        var rk;
        if (Yk.nodeType === Node.TEXT_NODE && null !== (rk = Yk.textContent) && void 0 !== rk && rk.trim()) {
          Rk.selectNodeContents(Yk);
          for (const kk of Rk.getClientRects()) kk.width >= 1 && kk.height >= 1 && jk.push(bk(kk))
        }
      }
      return jk
    }
    var Sk = jk(1720);
    const qk = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function nk() {
      const kk = document.createElement("div");
      kk.id = Gk, kk.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const Rk = document.createElement("div"),
        jk = document.createElement("pre");
      jk.id = "touchAuditReport", jk.style.cssText = "position:fixed;left:-10000px;top:0", kk.append(Rk, jk), document.body.append(kk);
      let Uk = "";
      (0, Sk.j)("touch", (() => jk.textContent));
      const nk = () => {
        const kk = !(0, Yk.A)(),
          Gk = function(kk) {
            const Rk = window.innerWidth,
              jk = window.innerHeight,
              rk = new Set(document.querySelectorAll(Ak)),
              Yk = [],
              Qk = [];
            for (const Ak of document.body.querySelectorAll("*")) {
              if (Ak.closest(Lk)) continue;
              if ([...Ak.childNodes].some((kk => {
                  var Rk;
                  return kk.nodeType === Node.TEXT_NODE && (null === (Rk = kk.textContent) || void 0 === Rk ? void 0 : Rk.trim())
                })) && !Ak.closest("input, textarea, select") && Qk.push(Ak), Ak.matches(Ck)) {
                Yk.push(Ak);
                continue
              }
              const kk = getComputedStyle(Ak);
              if ("none" === kk.pointerEvents) continue;
              const Rk = "pointer" === kk.cursor && (null === Ak.parentElement || "pointer" !== getComputedStyle(Ak.parentElement).cursor);
              (rk.has(Ak) || Rk) && Yk.push(Ak)
            }
            const wk = [],
              Tk = [],
              ck = new Map,
              yk = new Map;
            for (const Ak of Yk) {
              const rk = Bk(Ak, Rk, jk);
              if (!rk) continue;
              const Qk = bk(rk),
                Uk = Ik(Qk, Rk, jk);
              let Gk = null;
              const Lk = Ak.matches(Ck) && Uk instanceof HTMLCanvasElement;
              if (Uk && !Ak.contains(Uk) && !Lk) {
                const rk = Yk.find((kk => kk !== Ak && kk.contains(Uk) && !kk.contains(Ak)));
                if (kk && !rk || dk(Uk, Ak, Rk, jk)) {
                  Tk.push(`${Dk(Ak)} under ${Dk(Uk)}`);
                  continue
                }
                Gk = Dk(null !== rk && void 0 !== rk ? rk : Uk)
              }
              let lk = yk.get(Ak.parentElement);
              void 0 === lk && (lk = yk.size, yk.set(Ak.parentElement, lk)), ck.set(Ak, wk.length), wk.push({
                id: wk.length,
                label: Dk(Ak),
                ...Qk,
                frequent: Ak.matches(Ek),
                parent: lk,
                ancestors: [],
                coveredBy: Gk
              })
            }
            for (const [Ak, Ck] of ck)
              for (let kk = Ak.parentElement; kk; kk = kk.parentElement) {
                const Rk = ck.get(kk);
                void 0 !== Rk && wk[Ck].ancestors.push(Rk)
              }
            const Uk = [];
            for (const Ak of Qk) {
              if (!Bk(Ak, Rk, jk)) continue;
              const kk = lk(Ak);
              if (0 === kk.length) continue;
              const rk = Ik(kk[0], Rk, jk);
              if (rk && !Ak.contains(rk) && !(rk instanceof HTMLCanvasElement) && dk(rk, Ak, Rk, jk)) continue;
              const Yk = [];
              for (let Rk = Ak; Rk; Rk = Rk.parentElement) {
                const kk = ck.get(Rk);
                void 0 !== kk && Yk.push(kk)
              }
              const Qk = "currentCSSZoom" in Ak ? Ak.currentCSSZoom : 1,
                wk = Math.round(parseFloat(getComputedStyle(Ak).fontSize) * Qk * 10) / 10;
              Uk.push({
                label: Dk(Ak),
                size: wk,
                lines: kk,
                within: Yk
              })
            }
            return {
              vw: Rk,
              vh: jk,
              targets: wk,
              texts: Uk,
              underOverlay: Tk
            }
          }(kk),
          {
            vw: nk,
            vh: Kk,
            targets: ak
          } = Gk,
          pk = "inGame" === rk.c.get("gameState") && !kk && nk > Kk,
          zk = function(kk, Rk) {
            let {
              vw: jk,
              vh: rk,
              targets: Yk,
              texts: yk
            } = kk;
            const Uk = [],
              Ak = (kk, Rk, jk, rk) => {
                Uk.push({
                  rule: kk,
                  severity: Rk,
                  label: jk.label,
                  id: jk.id,
                  detail: rk
                })
              },
              Ck = wk(jk, rk);
            for (const wk of Yk) {
              const kk = Math.min(wk.w, wk.h);
              if ((wk.x < -1 || wk.y < -1 || wk.x + wk.w > jk + 1 || wk.y + wk.h > rk + 1) && Ak("off-screen", "error", wk, `${wk.w}\xd7${wk.h} at ${wk.x},${wk.y} runs off the ${jk}\xd7${rk} screen`), null !== wk.coveredBy && Ak("covered", "error", wk, `a tap on its centre lands on ${wk.coveredBy}`), kk < Qk.d.minTarget ? Ak("too-small", wk.ancestors.length > 0 ? "warn" : "error", wk, `${wk.w}\xd7${wk.h}, under ${Qk.d.minTarget} px`) : wk.frequent && kk < Qk.d.minFrequent && Ak("small-frequent", "warn", wk, `pressed constantly but ${wk.w}\xd7${wk.h}, under ${Qk.d.minFrequent} px`), Rk && wk.frequent) {
                const kk = wk.x + wk.w / 2,
                  Rk = wk.y + wk.h / 2,
                  Yk = Math.min(Math.hypot(kk, rk - Rk), Math.hypot(jk - kk, rk - Rk));
                Yk > Qk.d.reachPx && Ak("out-of-reach", "warn", wk, `centre ${Math.round(Yk)} px from the nearer thumb, beyond ${Qk.d.reachPx} px`)
              }
              Rk && ck(wk, Ck) > 0 && Ak("in-play-area", "warn", wk, "in the middle of the screen, where players look and tap to play")
            }
            for (let wk = 0; wk < Yk.length; wk++)
              for (let kk = wk + 1; kk < Yk.length; kk++) {
                const Rk = Yk[wk],
                  jk = Yk[kk];
                if (Rk.ancestors.includes(jk.id) || jk.ancestors.includes(Rk.id)) continue;
                const rk = Math.round(Tk(Rk, jk)),
                  yk = Rk.parent === jk.parent && (0 === rk || Rk.w === jk.w && Rk.h === jk.h);
                ck(Rk, jk) > 1 ? (Ak("overlap", "error", Rk, `overlaps ${jk.label}: a tap there is ambiguous`), Ak("overlap", "error", jk, `overlaps ${Rk.label}: a tap there is ambiguous`)) : !yk && rk < Qk.d.minGap && (Ak("crowded", "warn", Rk, `${rk} px from ${jk.label}, under ${Qk.d.minGap} px`), Ak("crowded", "warn", jk, `${rk} px from ${Rk.label}, under ${Qk.d.minGap} px`))
              }
            for (const wk of yk) {
              wk.size < Qk.d.minText && Uk.push({
                rule: "small-text",
                severity: "warn",
                label: wk.label,
                id: null,
                detail: `${wk.size} px text, under ${Qk.d.minText} px`
              });
              for (const kk of Yk) {
                const Rk = wk.lines.some((Rk => ck(Rk, kk) > 1));
                !wk.within.includes(kk.id) && Rk && Ak("text-over-target", "warn", kk, `${wk.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Uk
          }(Gk, pk);
        let Fk = `<svg width="${nk}" height="${Kk}" style="position:absolute;inset:0">`;
        if (pk) {
          for (const Rk of [0, nk]) Fk += `<circle cx="${Rk}" cy="${Kk}" r="${Qk.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const kk = wk(nk, Kk);
          Fk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        Rk.innerHTML = `${Fk}</svg>`;
        for (const jk of ak) {
          const kk = qk[yk(jk.id, zk)],
            rk = document.createElement("div");
          rk.style.cssText = `position:absolute;left:${jk.x}px;top:${jk.y}px;width:${jk.w}px;height:${jk.h}px;box-sizing:border-box;border:2px solid ${kk}`;
          const Yk = document.createElement("span");
          Yk.textContent = `${jk.w}\xd7${jk.h}`, Yk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, rk.append(Yk), Rk.append(rk)
        }
        const Hk = zk.filter((kk => "error" === kk.severity)),
          Zk = zk.filter((kk => "warn" === kk.severity)),
          tk = ak.map((kk => Math.min(kk.w, kk.h))),
          Xk = `touch audit ${nk}\xd7${Kk}${pk?", game HUD":""}: ${ak.length} targets${tk.length>0?`, smallest ${Math.min(...tk)} px`:""}, ${Hk.length} errors, ${Zk.length} warnings`;
        jk.textContent = [Xk, ...[...Hk, ...Zk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...Gk.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...ak.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`))].join("\n"), Xk !== Uk && (Uk = Xk, (0, Sk.k)("touch", Xk))
      };
      nk(), setInterval(nk, 2e3)
    }
  },
  7663: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk
    });
    const rk = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);