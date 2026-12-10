export const id = 78;
export const ids = [78];
export const modules = {
  6853: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      startTouchAudit: () => Kf
    });
    var bf = If(22),
      ef = If(1480);
    const Lf = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function nf(ff, tf) {
      return {
        x: Math.round(.3 * ff),
        y: Math.round(.2 * tf),
        w: Math.round(.4 * ff),
        h: Math.round(.55 * tf)
      }
    }

    function Ef(ff, tf) {
      const If = Math.max(ff.x - (tf.x + tf.w), tf.x - (ff.x + ff.w), 0),
        bf = Math.max(ff.y - (tf.y + tf.h), tf.y - (ff.y + ff.h), 0);
      return Math.hypot(If, bf)
    }

    function af(ff, tf) {
      const If = Math.min(ff.x + ff.w, tf.x + tf.w) - Math.max(ff.x, tf.x),
        bf = Math.min(ff.y + ff.h, tf.y + tf.h) - Math.max(ff.y, tf.y);
      return If > 0 && bf > 0 ? If * bf : 0
    }

    function df(ff, tf) {
      let If = "ok";
      for (const bf of tf)
        if (bf.id === ff) {
          if ("error" === bf.severity) return "error";
          If = "warn"
        } return If
    }
    var sf = If(2550);
    const Df = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      zf = ".TouchKeyHit.CanvasZone",
      uf = ".JumpKey, .CrouchKey, .TouchActionKey",
      Xf = "touchAuditLayer",
      of = `#${Xf}, .HudPreviewInGameUi`;

    function Cf(ff) {
      var tf, If;
      const bf = [...ff.classList].slice(0, 2).map((ff => `.${ff}`)).join(""),
        ef = (null !== (tf = null !== (If = ff.getAttribute("aria-label")) && void 0 !== If ? If : ff.textContent) && void 0 !== tf ? tf : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${ff.tagName.toLowerCase()}${bf}${ef?` "${ef}"`:""}`
    }

    function wf(ff) {
      const tf = Math.round(ff.left),
        If = Math.round(ff.top);
      return {
        x: tf,
        y: If,
        w: Math.round(ff.right) - tf,
        h: Math.round(ff.bottom) - If
      }
    }

    function Uf(ff, tf, If) {
      if (!(0, sf.e)(ff)) return null;
      const bf = ff.getBoundingClientRect(),
        ef = bf.right <= 0 || bf.bottom <= 0 || bf.left >= tf || bf.top >= If;
      return bf.width < 1 || bf.height < 1 || ef ? null : function(ff, tf) {
        const If = {
          left: tf.left,
          top: tf.top,
          right: tf.right,
          bottom: tf.bottom
        };
        for (let bf = ff.parentElement; bf && bf !== document.body; bf = bf.parentElement) {
          const ff = getComputedStyle(bf);
          if ("visible" === ff.overflowX && "visible" === ff.overflowY) continue;
          const ef = bf.getBoundingClientRect();
          if ("auto" !== ff.overflowX && "scroll" !== ff.overflowX && "auto" !== ff.overflowY && "scroll" !== ff.overflowY) {
            if (If.left = Math.max(If.left, ef.left), If.top = Math.max(If.top, ef.top), If.right = Math.min(If.right, ef.right), If.bottom = Math.min(If.bottom, ef.bottom), If.right - If.left < 1 || If.bottom - If.top < 1) return null
          } else if (tf.left < ef.left - 1 || tf.top < ef.top - 1 || tf.right > ef.right + 1 || tf.bottom > ef.bottom + 1) return null
        }
        return If
      }(ff, bf)
    }

    function Jf(ff, tf, If) {
      return document.elementFromPoint(Math.min(tf - 1, Math.max(0, ff.x + ff.w / 2)), Math.min(If - 1, Math.max(0, ff.y + ff.h / 2)))
    }

    function rf(ff, tf, If, bf) {
      for (let ef = ff; ef && !ef.contains(tf); ef = ef.parentElement) {
        if ("none" === getComputedStyle(ef).pointerEvents) continue;
        const ff = ef.getBoundingClientRect();
        if (ff.width * ff.height > If * bf * .5) return !0
      }
      return !1
    }

    function Tf(ff) {
      const tf = document.createRange(),
        If = [];
      for (const ef of ff.childNodes) {
        var bf;
        if (ef.nodeType === Node.TEXT_NODE && null !== (bf = ef.textContent) && void 0 !== bf && bf.trim()) {
          tf.selectNodeContents(ef);
          for (const ff of tf.getClientRects()) ff.width >= 1 && ff.height >= 1 && If.push(wf(ff))
        }
      }
      return If
    }
    var Of = If(2847);
    const kf = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Kf() {
      const ff = document.createElement("div");
      ff.id = Xf, ff.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const tf = document.createElement("div"),
        If = document.createElement("pre");
      If.id = "touchAuditReport", If.style.cssText = "position:fixed;left:-10000px;top:0", ff.append(tf, If), document.body.append(ff);
      let sf = "";
      (0, Of.f)("touch", (() => If.textContent));
      const Kf = () => {
        const ff = !(0, ef.s)(),
          Xf = function(ff) {
            const tf = window.innerWidth,
              If = window.innerHeight,
              bf = new Set(document.querySelectorAll(Df)),
              ef = [],
              Lf = [];
            for (const Df of document.body.querySelectorAll("*")) {
              if (Df.closest(of)) continue;
              if ([...Df.childNodes].some((ff => {
                  var tf;
                  return ff.nodeType === Node.TEXT_NODE && (null === (tf = ff.textContent) || void 0 === tf ? void 0 : tf.trim())
                })) && !Df.closest("input, textarea, select") && Lf.push(Df), Df.matches(zf)) {
                ef.push(Df);
                continue
              }
              const ff = getComputedStyle(Df);
              if ("none" === ff.pointerEvents) continue;
              const tf = "pointer" === ff.cursor && (null === Df.parentElement || "pointer" !== getComputedStyle(Df.parentElement).cursor);
              (bf.has(Df) || tf) && ef.push(Df)
            }
            const nf = [],
              Ef = [],
              af = new Map,
              df = new Map;
            for (const Df of ef) {
              const bf = Uf(Df, tf, If);
              if (!bf) continue;
              const Lf = wf(bf),
                sf = Jf(Lf, tf, If);
              let Xf = null;
              const of = Df.matches(zf) && sf instanceof HTMLCanvasElement;
              if (sf && !Df.contains(sf) && !of) {
                const bf = ef.find((ff => ff !== Df && ff.contains(sf) && !ff.contains(Df)));
                if (ff && !bf || rf(sf, Df, tf, If)) {
                  Ef.push(`${Cf(Df)} under ${Cf(sf)}`);
                  continue
                }
                Xf = Cf(null !== bf && void 0 !== bf ? bf : sf)
              }
              let Tf = df.get(Df.parentElement);
              void 0 === Tf && (Tf = df.size, df.set(Df.parentElement, Tf)), af.set(Df, nf.length), nf.push({
                id: nf.length,
                label: Cf(Df),
                ...Lf,
                frequent: Df.matches(uf),
                parent: Tf,
                ancestors: [],
                coveredBy: Xf
              })
            }
            for (const [Df, zf] of af)
              for (let ff = Df.parentElement; ff; ff = ff.parentElement) {
                const tf = af.get(ff);
                void 0 !== tf && nf[zf].ancestors.push(tf)
              }
            const sf = [];
            for (const Df of Lf) {
              if (!Uf(Df, tf, If)) continue;
              const ff = Tf(Df);
              if (0 === ff.length) continue;
              const bf = Jf(ff[0], tf, If);
              if (bf && !Df.contains(bf) && !(bf instanceof HTMLCanvasElement) && rf(bf, Df, tf, If)) continue;
              const ef = [];
              for (let tf = Df; tf; tf = tf.parentElement) {
                const ff = af.get(tf);
                void 0 !== ff && ef.push(ff)
              }
              const Lf = "currentCSSZoom" in Df ? Df.currentCSSZoom : 1,
                nf = Math.round(parseFloat(getComputedStyle(Df).fontSize) * Lf * 10) / 10;
              sf.push({
                label: Cf(Df),
                size: nf,
                lines: ff,
                within: ef
              })
            }
            return {
              vw: tf,
              vh: If,
              targets: nf,
              texts: sf,
              underOverlay: Ef
            }
          }(ff),
          {
            vw: Kf,
            vh: lf,
            targets: Bf
          } = Xf,
          Qf = "inGame" === bf.c.get("gameState") && !ff && Kf > lf,
          Yf = function(ff, tf) {
            let {
              vw: If,
              vh: bf,
              targets: ef,
              texts: df
            } = ff;
            const sf = [],
              Df = (ff, tf, If, bf) => {
                sf.push({
                  rule: ff,
                  severity: tf,
                  label: If.label,
                  id: If.id,
                  detail: bf
                })
              },
              zf = nf(If, bf);
            for (const nf of ef) {
              const ff = Math.min(nf.w, nf.h);
              if ((nf.x < -1 || nf.y < -1 || nf.x + nf.w > If + 1 || nf.y + nf.h > bf + 1) && Df("off-screen", "error", nf, `${nf.w}\xd7${nf.h} at ${nf.x},${nf.y} runs off the ${If}\xd7${bf} screen`), null !== nf.coveredBy && Df("covered", "error", nf, `a tap on its centre lands on ${nf.coveredBy}`), ff < Lf.minTarget ? Df("too-small", nf.ancestors.length > 0 ? "warn" : "error", nf, `${nf.w}\xd7${nf.h}, under ${Lf.minTarget} px`) : nf.frequent && ff < Lf.minFrequent && Df("small-frequent", "warn", nf, `pressed constantly but ${nf.w}\xd7${nf.h}, under ${Lf.minFrequent} px`), tf && nf.frequent) {
                const ff = nf.x + nf.w / 2,
                  tf = nf.y + nf.h / 2,
                  ef = Math.min(Math.hypot(ff, bf - tf), Math.hypot(If - ff, bf - tf));
                ef > Lf.reachPx && Df("out-of-reach", "warn", nf, `centre ${Math.round(ef)} px from the nearer thumb, beyond ${Lf.reachPx} px`)
              }
              tf && af(nf, zf) > 0 && Df("in-play-area", "warn", nf, "in the middle of the screen, where players look and tap to play")
            }
            for (let nf = 0; nf < ef.length; nf++)
              for (let ff = nf + 1; ff < ef.length; ff++) {
                const tf = ef[nf],
                  If = ef[ff];
                if (tf.ancestors.includes(If.id) || If.ancestors.includes(tf.id)) continue;
                const bf = Math.round(Ef(tf, If)),
                  df = tf.parent === If.parent && (0 === bf || tf.w === If.w && tf.h === If.h);
                af(tf, If) > 1 ? (Df("overlap", "error", tf, `overlaps ${If.label}: a tap there is ambiguous`), Df("overlap", "error", If, `overlaps ${tf.label}: a tap there is ambiguous`)) : !df && bf < Lf.minGap && (Df("crowded", "warn", tf, `${bf} px from ${If.label}, under ${Lf.minGap} px`), Df("crowded", "warn", If, `${bf} px from ${tf.label}, under ${Lf.minGap} px`))
              }
            for (const nf of df) {
              nf.size < Lf.minText && sf.push({
                rule: "small-text",
                severity: "warn",
                label: nf.label,
                id: null,
                detail: `${nf.size} px text, under ${Lf.minText} px`
              });
              for (const ff of ef) {
                const tf = nf.lines.some((tf => af(tf, ff) > 1));
                !nf.within.includes(ff.id) && tf && Df("text-over-target", "warn", ff, `${nf.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return sf
          }(Xf, Qf);
        let Af = `<svg width="${Kf}" height="${lf}" style="position:absolute;inset:0">`;
        if (Qf) {
          for (const tf of [0, Kf]) Af += `<circle cx="${tf}" cy="${lf}" r="${Lf.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const ff = nf(Kf, lf);
          Af += `<rect x="${ff.x}" y="${ff.y}" width="${ff.w}" height="${ff.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        tf.innerHTML = `${Af}</svg>`;
        for (const If of Bf) {
          const ff = kf[df(If.id, Yf)],
            bf = document.createElement("div");
          bf.style.cssText = `position:absolute;left:${If.x}px;top:${If.y}px;width:${If.w}px;height:${If.h}px;box-sizing:border-box;border:2px solid ${ff}`;
          const ef = document.createElement("span");
          ef.textContent = `${If.w}\xd7${If.h}`, ef.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ff};color:#000`, bf.append(ef), tf.append(bf)
        }
        const Sf = Yf.filter((ff => "error" === ff.severity)),
          Vf = Yf.filter((ff => "warn" === ff.severity)),
          jf = Bf.map((ff => Math.min(ff.w, ff.h))),
          Rf = `touch audit ${Kf}\xd7${lf}${Qf?", game HUD":""}: ${Bf.length} targets${jf.length>0?`, smallest ${Math.min(...jf)} px`:""}, ${Sf.length} errors, ${Vf.length} warnings`;
        If.textContent = [Rf, ...[...Sf, ...Vf].map((ff => `${ff.severity} ${ff.rule}: ${ff.label}: ${ff.detail}`)), ...Xf.underOverlay.map((ff => `left out: ${ff}`)), "targets:", ...Bf.map((ff => `${ff.label} ${ff.w}\xd7${ff.h} at ${ff.x},${ff.y}${ff.frequent?" (frequent)":""}`))].join("\n"), Rf !== sf && (sf = Rf, (0, Of.i)("touch", Rf))
      };
      Kf(), setInterval(Kf, 2e3)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);