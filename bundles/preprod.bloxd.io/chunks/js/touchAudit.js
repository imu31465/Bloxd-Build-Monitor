export const id = 81;
export const ids = [81];
export const modules = {
  8372: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      startTouchAudit: () => pk
    });
    var Xk = Ck(21),
      Sk = Ck(1627),
      Tk = Ck(8380);

    function wk(kk, ek) {
      return {
        x: Math.round(.3 * kk),
        y: Math.round(.2 * ek),
        w: Math.round(.4 * kk),
        h: Math.round(.55 * ek)
      }
    }

    function ik(kk, ek) {
      const Ck = Math.max(kk.x - (ek.x + ek.w), ek.x - (kk.x + kk.w), 0),
        Xk = Math.max(kk.y - (ek.y + ek.h), ek.y - (kk.y + kk.h), 0);
      return Math.hypot(Ck, Xk)
    }

    function Gk(kk, ek) {
      const Ck = Math.min(kk.x + kk.w, ek.x + ek.w) - Math.max(kk.x, ek.x),
        Xk = Math.min(kk.y + kk.h, ek.y + ek.h) - Math.max(kk.y, ek.y);
      return Ck > 0 && Xk > 0 ? Ck * Xk : 0
    }

    function Vk(kk, ek) {
      let Ck = "ok";
      for (const Xk of ek)
        if (Xk.id === kk) {
          if ("error" === Xk.severity) return "error";
          Ck = "warn"
        } return Ck
    }
    var Yk = Ck(2945);
    const dk = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      uk = ".TouchKeyHit.CanvasZone",
      Kk = ".JumpKey, .CrouchKey, .TouchActionKey",
      Qk = "touchAuditLayer",
      Jk = `#${Qk}, .HudPreviewInGameUi`;

    function Pk(kk) {
      var ek, Ck;
      const Xk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
        Sk = (null !== (ek = null !== (Ck = kk.getAttribute("aria-label")) && void 0 !== Ck ? Ck : kk.textContent) && void 0 !== ek ? ek : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${kk.tagName.toLowerCase()}${Xk}${Sk?` "${Sk}"`:""}`
    }

    function xk(kk) {
      const ek = Math.round(kk.left),
        Ck = Math.round(kk.top);
      return {
        x: ek,
        y: Ck,
        w: Math.round(kk.right) - ek,
        h: Math.round(kk.bottom) - Ck
      }
    }

    function ck(kk, ek, Ck) {
      if (!(0, Yk.c)(kk)) return null;
      const Xk = kk.getBoundingClientRect(),
        Sk = Xk.right <= 0 || Xk.bottom <= 0 || Xk.left >= ek || Xk.top >= Ck;
      return Xk.width < 1 || Xk.height < 1 || Sk ? null : function(kk, ek) {
        const Ck = {
          left: ek.left,
          top: ek.top,
          right: ek.right,
          bottom: ek.bottom
        };
        for (let Xk = kk.parentElement; Xk && Xk !== document.body; Xk = Xk.parentElement) {
          const kk = getComputedStyle(Xk);
          if ("visible" === kk.overflowX && "visible" === kk.overflowY) continue;
          const Sk = Xk.getBoundingClientRect();
          if ("auto" !== kk.overflowX && "scroll" !== kk.overflowX && "auto" !== kk.overflowY && "scroll" !== kk.overflowY) {
            if (Ck.left = Math.max(Ck.left, Sk.left), Ck.top = Math.max(Ck.top, Sk.top), Ck.right = Math.min(Ck.right, Sk.right), Ck.bottom = Math.min(Ck.bottom, Sk.bottom), Ck.right - Ck.left < 1 || Ck.bottom - Ck.top < 1) return null
          } else if (ek.left < Sk.left - 1 || ek.top < Sk.top - 1 || ek.right > Sk.right + 1 || ek.bottom > Sk.bottom + 1) return null
        }
        return Ck
      }(kk, Xk)
    }

    function Ak(kk, ek, Ck) {
      return document.elementFromPoint(Math.min(ek - 1, Math.max(0, kk.x + kk.w / 2)), Math.min(Ck - 1, Math.max(0, kk.y + kk.h / 2)))
    }

    function yk(kk, ek, Ck, Xk) {
      for (let Sk = kk; Sk && !Sk.contains(ek); Sk = Sk.parentElement) {
        if ("none" === getComputedStyle(Sk).pointerEvents) continue;
        const kk = Sk.getBoundingClientRect();
        if (kk.width * kk.height > Ck * Xk * .5) return !0
      }
      return !1
    }

    function Uk(kk) {
      const ek = document.createRange(),
        Ck = [];
      for (const Sk of kk.childNodes) {
        var Xk;
        if (Sk.nodeType === Node.TEXT_NODE && null !== (Xk = Sk.textContent) && void 0 !== Xk && Xk.trim()) {
          ek.selectNodeContents(Sk);
          for (const kk of ek.getClientRects()) kk.width >= 1 && kk.height >= 1 && Ck.push(xk(kk))
        }
      }
      return Ck
    }
    var Rk = Ck(2417);
    const lk = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function pk() {
      const kk = document.createElement("div");
      kk.id = Qk, kk.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const ek = document.createElement("div"),
        Ck = document.createElement("pre");
      Ck.id = "touchAuditReport", Ck.style.cssText = "position:fixed;left:-10000px;top:0", kk.append(ek, Ck), document.body.append(kk);
      let Yk = "";
      (0, Rk.g)("touch", (() => Ck.textContent));
      const pk = () => {
        const kk = !(0, Sk.q)(),
          Qk = function(kk) {
            const ek = window.innerWidth,
              Ck = window.innerHeight,
              Xk = new Set(document.querySelectorAll(dk)),
              Sk = [],
              Tk = [];
            for (const dk of document.body.querySelectorAll("*")) {
              if (dk.closest(Jk)) continue;
              if ([...dk.childNodes].some((kk => {
                  var ek;
                  return kk.nodeType === Node.TEXT_NODE && (null === (ek = kk.textContent) || void 0 === ek ? void 0 : ek.trim())
                })) && !dk.closest("input, textarea, select") && Tk.push(dk), dk.matches(uk)) {
                Sk.push(dk);
                continue
              }
              const kk = getComputedStyle(dk);
              if ("none" === kk.pointerEvents) continue;
              const ek = "pointer" === kk.cursor && (null === dk.parentElement || "pointer" !== getComputedStyle(dk.parentElement).cursor);
              (Xk.has(dk) || ek) && Sk.push(dk)
            }
            const wk = [],
              ik = [],
              Gk = new Map,
              Vk = new Map;
            for (const dk of Sk) {
              const Xk = ck(dk, ek, Ck);
              if (!Xk) continue;
              const Tk = xk(Xk),
                Yk = Ak(Tk, ek, Ck);
              let Qk = null;
              const Jk = dk.matches(uk) && Yk instanceof HTMLCanvasElement;
              if (Yk && !dk.contains(Yk) && !Jk) {
                const Xk = Sk.find((kk => kk !== dk && kk.contains(Yk) && !kk.contains(dk)));
                if (kk && !Xk || yk(Yk, dk, ek, Ck)) {
                  ik.push(`${Pk(dk)} under ${Pk(Yk)}`);
                  continue
                }
                Qk = Pk(null !== Xk && void 0 !== Xk ? Xk : Yk)
              }
              let Uk = Vk.get(dk.parentElement);
              void 0 === Uk && (Uk = Vk.size, Vk.set(dk.parentElement, Uk)), Gk.set(dk, wk.length), wk.push({
                id: wk.length,
                label: Pk(dk),
                ...Tk,
                frequent: dk.matches(Kk),
                parent: Uk,
                ancestors: [],
                coveredBy: Qk
              })
            }
            for (const [dk, uk] of Gk)
              for (let kk = dk.parentElement; kk; kk = kk.parentElement) {
                const ek = Gk.get(kk);
                void 0 !== ek && wk[uk].ancestors.push(ek)
              }
            const Yk = [];
            for (const dk of Tk) {
              if (!ck(dk, ek, Ck)) continue;
              const kk = Uk(dk);
              if (0 === kk.length) continue;
              const Xk = Ak(kk[0], ek, Ck);
              if (Xk && !dk.contains(Xk) && !(Xk instanceof HTMLCanvasElement) && yk(Xk, dk, ek, Ck)) continue;
              const Sk = [];
              for (let ek = dk; ek; ek = ek.parentElement) {
                const kk = Gk.get(ek);
                void 0 !== kk && Sk.push(kk)
              }
              const Tk = "currentCSSZoom" in dk ? dk.currentCSSZoom : 1,
                wk = Math.round(parseFloat(getComputedStyle(dk).fontSize) * Tk * 10) / 10;
              Yk.push({
                label: Pk(dk),
                size: wk,
                lines: kk,
                within: Sk
              })
            }
            return {
              vw: ek,
              vh: Ck,
              targets: wk,
              texts: Yk,
              underOverlay: ik
            }
          }(kk),
          {
            vw: pk,
            vh: nk,
            targets: fk
          } = Qk,
          Zk = "inGame" === Xk.b.get("gameState") && !kk && pk > nk,
          ak = function(kk, ek) {
            let {
              vw: Ck,
              vh: Xk,
              targets: Sk,
              texts: Vk
            } = kk;
            const Yk = [],
              dk = (kk, ek, Ck, Xk) => {
                Yk.push({
                  rule: kk,
                  severity: ek,
                  label: Ck.label,
                  id: Ck.id,
                  detail: Xk
                })
              },
              uk = wk(Ck, Xk);
            for (const wk of Sk) {
              const kk = Math.min(wk.w, wk.h);
              if ((wk.x < -1 || wk.y < -1 || wk.x + wk.w > Ck + 1 || wk.y + wk.h > Xk + 1) && dk("off-screen", "error", wk, `${wk.w}\xd7${wk.h} at ${wk.x},${wk.y} runs off the ${Ck}\xd7${Xk} screen`), null !== wk.coveredBy && dk("covered", "error", wk, `a tap on its centre lands on ${wk.coveredBy}`), kk < Tk.d.minTarget ? dk("too-small", wk.ancestors.length > 0 ? "warn" : "error", wk, `${wk.w}\xd7${wk.h}, under ${Tk.d.minTarget} px`) : wk.frequent && kk < Tk.d.minFrequent && dk("small-frequent", "warn", wk, `pressed constantly but ${wk.w}\xd7${wk.h}, under ${Tk.d.minFrequent} px`), ek && wk.frequent) {
                const kk = wk.x + wk.w / 2,
                  ek = wk.y + wk.h / 2,
                  Sk = Math.min(Math.hypot(kk, Xk - ek), Math.hypot(Ck - kk, Xk - ek));
                Sk > Tk.d.reachPx && dk("out-of-reach", "warn", wk, `centre ${Math.round(Sk)} px from the nearer thumb, beyond ${Tk.d.reachPx} px`)
              }
              ek && Gk(wk, uk) > 0 && dk("in-play-area", "warn", wk, "in the middle of the screen, where players look and tap to play")
            }
            for (let wk = 0; wk < Sk.length; wk++)
              for (let kk = wk + 1; kk < Sk.length; kk++) {
                const ek = Sk[wk],
                  Ck = Sk[kk];
                if (ek.ancestors.includes(Ck.id) || Ck.ancestors.includes(ek.id)) continue;
                const Xk = Math.round(ik(ek, Ck)),
                  Vk = ek.parent === Ck.parent && (0 === Xk || ek.w === Ck.w && ek.h === Ck.h);
                Gk(ek, Ck) > 1 ? (dk("overlap", "error", ek, `overlaps ${Ck.label}: a tap there is ambiguous`), dk("overlap", "error", Ck, `overlaps ${ek.label}: a tap there is ambiguous`)) : !Vk && Xk < Tk.d.minGap && (dk("crowded", "warn", ek, `${Xk} px from ${Ck.label}, under ${Tk.d.minGap} px`), dk("crowded", "warn", Ck, `${Xk} px from ${ek.label}, under ${Tk.d.minGap} px`))
              }
            for (const wk of Vk) {
              wk.size < Tk.d.minText && Yk.push({
                rule: "small-text",
                severity: "warn",
                label: wk.label,
                id: null,
                detail: `${wk.size} px text, under ${Tk.d.minText} px`
              });
              for (const kk of Sk) {
                const ek = wk.lines.some((ek => Gk(ek, kk) > 1));
                !wk.within.includes(kk.id) && ek && dk("text-over-target", "warn", kk, `${wk.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Yk
          }(Qk, Zk);
        let qk = `<svg width="${pk}" height="${nk}" style="position:absolute;inset:0">`;
        if (Zk) {
          for (const ek of [0, pk]) qk += `<circle cx="${ek}" cy="${nk}" r="${Tk.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const kk = wk(pk, nk);
          qk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        ek.innerHTML = `${qk}</svg>`;
        for (const Ck of fk) {
          const kk = lk[Vk(Ck.id, ak)],
            Xk = document.createElement("div");
          Xk.style.cssText = `position:absolute;left:${Ck.x}px;top:${Ck.y}px;width:${Ck.w}px;height:${Ck.h}px;box-sizing:border-box;border:2px solid ${kk}`;
          const Sk = document.createElement("span");
          Sk.textContent = `${Ck.w}\xd7${Ck.h}`, Sk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, Xk.append(Sk), ek.append(Xk)
        }
        const bk = ak.filter((kk => "error" === kk.severity)),
          rk = ak.filter((kk => "warn" === kk.severity)),
          Mk = fk.map((kk => Math.min(kk.w, kk.h))),
          jk = `touch audit ${pk}\xd7${nk}${Zk?", game HUD":""}: ${fk.length} targets${Mk.length>0?`, smallest ${Math.min(...Mk)} px`:""}, ${bk.length} errors, ${rk.length} warnings`;
        Ck.textContent = [jk, ...[...bk, ...rk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...Qk.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...fk.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`))].join("\n"), jk !== Yk && (Yk = jk, (0, Rk.i)("touch", jk))
      };
      pk(), setInterval(pk, 2e3)
    }
  },
  8380: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    const Xk = {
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