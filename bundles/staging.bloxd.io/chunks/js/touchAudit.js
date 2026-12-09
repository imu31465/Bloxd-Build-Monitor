export const id = 77;
export const ids = [77];
export const modules = {
  7032: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      startTouchAudit: () => Dt
    });
    var Lt = ht(22),
      Rt = ht(1516);
    const At = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function bt(tt, pt) {
      return {
        x: Math.round(.3 * tt),
        y: Math.round(.2 * pt),
        w: Math.round(.4 * tt),
        h: Math.round(.55 * pt)
      }
    }

    function Ut(tt, pt) {
      const ht = Math.max(tt.x - (pt.x + pt.w), pt.x - (tt.x + tt.w), 0),
        Lt = Math.max(tt.y - (pt.y + pt.h), pt.y - (tt.y + tt.h), 0);
      return Math.hypot(ht, Lt)
    }

    function Gt(tt, pt) {
      const ht = Math.min(tt.x + tt.w, pt.x + pt.w) - Math.max(tt.x, pt.x),
        Lt = Math.min(tt.y + tt.h, pt.y + pt.h) - Math.max(tt.y, pt.y);
      return ht > 0 && Lt > 0 ? ht * Lt : 0
    }

    function et(tt, pt) {
      let ht = "ok";
      for (const Lt of pt)
        if (Lt.id === tt) {
          if ("error" === Lt.severity) return "error";
          ht = "warn"
        } return ht
    }
    var kt = ht(2518);
    const mt = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      Tt = ".TouchKeyHit.CanvasZone",
      Ot = ".JumpKey, .CrouchKey, .TouchActionKey",
      rt = "touchAuditLayer",
      ft = `#${rt}, .HudPreviewInGameUi`;

    function Kt(tt) {
      var pt, ht;
      const Lt = [...tt.classList].slice(0, 2).map((tt => `.${tt}`)).join(""),
        Rt = (null !== (pt = null !== (ht = tt.getAttribute("aria-label")) && void 0 !== ht ? ht : tt.textContent) && void 0 !== pt ? pt : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${tt.tagName.toLowerCase()}${Lt}${Rt?` "${Rt}"`:""}`
    }

    function it(tt) {
      const pt = Math.round(tt.left),
        ht = Math.round(tt.top);
      return {
        x: pt,
        y: ht,
        w: Math.round(tt.right) - pt,
        h: Math.round(tt.bottom) - ht
      }
    }

    function qt(tt, pt, ht) {
      if (!(0, kt.b)(tt)) return null;
      const Lt = tt.getBoundingClientRect(),
        Rt = Lt.right <= 0 || Lt.bottom <= 0 || Lt.left >= pt || Lt.top >= ht;
      return Lt.width < 1 || Lt.height < 1 || Rt ? null : function(tt, pt) {
        const ht = {
          left: pt.left,
          top: pt.top,
          right: pt.right,
          bottom: pt.bottom
        };
        for (let Lt = tt.parentElement; Lt && Lt !== document.body; Lt = Lt.parentElement) {
          const tt = getComputedStyle(Lt);
          if ("visible" === tt.overflowX && "visible" === tt.overflowY) continue;
          const Rt = Lt.getBoundingClientRect();
          if ("auto" !== tt.overflowX && "scroll" !== tt.overflowX && "auto" !== tt.overflowY && "scroll" !== tt.overflowY) {
            if (ht.left = Math.max(ht.left, Rt.left), ht.top = Math.max(ht.top, Rt.top), ht.right = Math.min(ht.right, Rt.right), ht.bottom = Math.min(ht.bottom, Rt.bottom), ht.right - ht.left < 1 || ht.bottom - ht.top < 1) return null
          } else if (pt.left < Rt.left - 1 || pt.top < Rt.top - 1 || pt.right > Rt.right + 1 || pt.bottom > Rt.bottom + 1) return null
        }
        return ht
      }(tt, Lt)
    }

    function ot(tt, pt, ht) {
      return document.elementFromPoint(Math.min(pt - 1, Math.max(0, tt.x + tt.w / 2)), Math.min(ht - 1, Math.max(0, tt.y + tt.h / 2)))
    }

    function It(tt, pt, ht, Lt) {
      for (let Rt = tt; Rt && !Rt.contains(pt); Rt = Rt.parentElement) {
        if ("none" === getComputedStyle(Rt).pointerEvents) continue;
        const tt = Rt.getBoundingClientRect();
        if (tt.width * tt.height > ht * Lt * .5) return !0
      }
      return !1
    }

    function Qt(tt) {
      const pt = document.createRange(),
        ht = [];
      for (const Rt of tt.childNodes) {
        var Lt;
        if (Rt.nodeType === Node.TEXT_NODE && null !== (Lt = Rt.textContent) && void 0 !== Lt && Lt.trim()) {
          pt.selectNodeContents(Rt);
          for (const tt of pt.getClientRects()) tt.width >= 1 && tt.height >= 1 && ht.push(it(tt))
        }
      }
      return ht
    }
    var Yt = ht(2792);
    const Bt = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Dt() {
      const tt = document.createElement("div");
      tt.id = rt, tt.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const pt = document.createElement("div"),
        ht = document.createElement("pre");
      ht.id = "touchAuditReport", ht.style.cssText = "position:fixed;left:-10000px;top:0", tt.append(pt, ht), document.body.append(tt);
      let kt = "";
      (0, Yt.g)("touch", (() => ht.textContent));
      const Dt = () => {
        const tt = !(0, Rt.A)(),
          rt = function(tt) {
            const pt = window.innerWidth,
              ht = window.innerHeight,
              Lt = new Set(document.querySelectorAll(mt)),
              Rt = [],
              At = [];
            for (const mt of document.body.querySelectorAll("*")) {
              if (mt.closest(ft)) continue;
              if ([...mt.childNodes].some((tt => {
                  var pt;
                  return tt.nodeType === Node.TEXT_NODE && (null === (pt = tt.textContent) || void 0 === pt ? void 0 : pt.trim())
                })) && !mt.closest("input, textarea, select") && At.push(mt), mt.matches(Tt)) {
                Rt.push(mt);
                continue
              }
              const tt = getComputedStyle(mt);
              if ("none" === tt.pointerEvents) continue;
              const pt = "pointer" === tt.cursor && (null === mt.parentElement || "pointer" !== getComputedStyle(mt.parentElement).cursor);
              (Lt.has(mt) || pt) && Rt.push(mt)
            }
            const bt = [],
              Ut = [],
              Gt = new Map,
              et = new Map;
            for (const mt of Rt) {
              const Lt = qt(mt, pt, ht);
              if (!Lt) continue;
              const At = it(Lt),
                kt = ot(At, pt, ht);
              let rt = null;
              const ft = mt.matches(Tt) && kt instanceof HTMLCanvasElement;
              if (kt && !mt.contains(kt) && !ft) {
                const Lt = Rt.find((tt => tt !== mt && tt.contains(kt) && !tt.contains(mt)));
                if (tt && !Lt || It(kt, mt, pt, ht)) {
                  Ut.push(`${Kt(mt)} under ${Kt(kt)}`);
                  continue
                }
                rt = Kt(null !== Lt && void 0 !== Lt ? Lt : kt)
              }
              let Qt = et.get(mt.parentElement);
              void 0 === Qt && (Qt = et.size, et.set(mt.parentElement, Qt)), Gt.set(mt, bt.length), bt.push({
                id: bt.length,
                label: Kt(mt),
                ...At,
                frequent: mt.matches(Ot),
                parent: Qt,
                ancestors: [],
                coveredBy: rt
              })
            }
            for (const [mt, Tt] of Gt)
              for (let tt = mt.parentElement; tt; tt = tt.parentElement) {
                const pt = Gt.get(tt);
                void 0 !== pt && bt[Tt].ancestors.push(pt)
              }
            const kt = [];
            for (const mt of At) {
              if (!qt(mt, pt, ht)) continue;
              const tt = Qt(mt);
              if (0 === tt.length) continue;
              const Lt = ot(tt[0], pt, ht);
              if (Lt && !mt.contains(Lt) && !(Lt instanceof HTMLCanvasElement) && It(Lt, mt, pt, ht)) continue;
              const Rt = [];
              for (let pt = mt; pt; pt = pt.parentElement) {
                const tt = Gt.get(pt);
                void 0 !== tt && Rt.push(tt)
              }
              const At = "currentCSSZoom" in mt ? mt.currentCSSZoom : 1,
                bt = Math.round(parseFloat(getComputedStyle(mt).fontSize) * At * 10) / 10;
              kt.push({
                label: Kt(mt),
                size: bt,
                lines: tt,
                within: Rt
              })
            }
            return {
              vw: pt,
              vh: ht,
              targets: bt,
              texts: kt,
              underOverlay: Ut
            }
          }(tt),
          {
            vw: Dt,
            vh: Mt,
            targets: Ct
          } = rt,
          jt = "inGame" === Lt.b.get("gameState") && !tt && Dt > Mt,
          lt = function(tt, pt) {
            let {
              vw: ht,
              vh: Lt,
              targets: Rt,
              texts: et
            } = tt;
            const kt = [],
              mt = (tt, pt, ht, Lt) => {
                kt.push({
                  rule: tt,
                  severity: pt,
                  label: ht.label,
                  id: ht.id,
                  detail: Lt
                })
              },
              Tt = bt(ht, Lt);
            for (const bt of Rt) {
              const tt = Math.min(bt.w, bt.h);
              if ((bt.x < -1 || bt.y < -1 || bt.x + bt.w > ht + 1 || bt.y + bt.h > Lt + 1) && mt("off-screen", "error", bt, `${bt.w}\xd7${bt.h} at ${bt.x},${bt.y} runs off the ${ht}\xd7${Lt} screen`), null !== bt.coveredBy && mt("covered", "error", bt, `a tap on its centre lands on ${bt.coveredBy}`), tt < At.minTarget ? mt("too-small", bt.ancestors.length > 0 ? "warn" : "error", bt, `${bt.w}\xd7${bt.h}, under ${At.minTarget} px`) : bt.frequent && tt < At.minFrequent && mt("small-frequent", "warn", bt, `pressed constantly but ${bt.w}\xd7${bt.h}, under ${At.minFrequent} px`), pt && bt.frequent) {
                const tt = bt.x + bt.w / 2,
                  pt = bt.y + bt.h / 2,
                  Rt = Math.min(Math.hypot(tt, Lt - pt), Math.hypot(ht - tt, Lt - pt));
                Rt > At.reachPx && mt("out-of-reach", "warn", bt, `centre ${Math.round(Rt)} px from the nearer thumb, beyond ${At.reachPx} px`)
              }
              pt && Gt(bt, Tt) > 0 && mt("in-play-area", "warn", bt, "in the middle of the screen, where players look and tap to play")
            }
            for (let bt = 0; bt < Rt.length; bt++)
              for (let tt = bt + 1; tt < Rt.length; tt++) {
                const pt = Rt[bt],
                  ht = Rt[tt];
                if (pt.ancestors.includes(ht.id) || ht.ancestors.includes(pt.id)) continue;
                const Lt = Math.round(Ut(pt, ht)),
                  et = pt.parent === ht.parent && (0 === Lt || pt.w === ht.w && pt.h === ht.h);
                Gt(pt, ht) > 1 ? (mt("overlap", "error", pt, `overlaps ${ht.label}: a tap there is ambiguous`), mt("overlap", "error", ht, `overlaps ${pt.label}: a tap there is ambiguous`)) : !et && Lt < At.minGap && (mt("crowded", "warn", pt, `${Lt} px from ${ht.label}, under ${At.minGap} px`), mt("crowded", "warn", ht, `${Lt} px from ${pt.label}, under ${At.minGap} px`))
              }
            for (const bt of et) {
              bt.size < At.minText && kt.push({
                rule: "small-text",
                severity: "warn",
                label: bt.label,
                id: null,
                detail: `${bt.size} px text, under ${At.minText} px`
              });
              for (const tt of Rt) {
                const pt = bt.lines.some((pt => Gt(pt, tt) > 1));
                !bt.within.includes(tt.id) && pt && mt("text-over-target", "warn", tt, `${bt.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return kt
          }(rt, jt);
        let Xt = `<svg width="${Dt}" height="${Mt}" style="position:absolute;inset:0">`;
        if (jt) {
          for (const pt of [0, Dt]) Xt += `<circle cx="${pt}" cy="${Mt}" r="${At.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const tt = bt(Dt, Mt);
          Xt += `<rect x="${tt.x}" y="${tt.y}" width="${tt.w}" height="${tt.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        pt.innerHTML = `${Xt}</svg>`;
        for (const ht of Ct) {
          const tt = Bt[et(ht.id, lt)],
            Lt = document.createElement("div");
          Lt.style.cssText = `position:absolute;left:${ht.x}px;top:${ht.y}px;width:${ht.w}px;height:${ht.h}px;box-sizing:border-box;border:2px solid ${tt}`;
          const Rt = document.createElement("span");
          Rt.textContent = `${ht.w}\xd7${ht.h}`, Rt.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${tt};color:#000`, Lt.append(Rt), pt.append(Lt)
        }
        const st = lt.filter((tt => "error" === tt.severity)),
          dt = lt.filter((tt => "warn" === tt.severity)),
          Wt = Ct.map((tt => Math.min(tt.w, tt.h))),
          ut = `touch audit ${Dt}\xd7${Mt}${jt?", game HUD":""}: ${Ct.length} targets${Wt.length>0?`, smallest ${Math.min(...Wt)} px`:""}, ${st.length} errors, ${dt.length} warnings`;
        ht.textContent = [ut, ...[...st, ...dt].map((tt => `${tt.severity} ${tt.rule}: ${tt.label}: ${tt.detail}`)), ...rt.underOverlay.map((tt => `left out: ${tt}`)), "targets:", ...Ct.map((tt => `${tt.label} ${tt.w}\xd7${tt.h} at ${tt.x},${tt.y}${tt.frequent?" (frequent)":""}`))].join("\n"), ut !== kt && (kt = ut, (0, Yt.j)("touch", ut))
      };
      Dt(), setInterval(Dt, 2e3)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);