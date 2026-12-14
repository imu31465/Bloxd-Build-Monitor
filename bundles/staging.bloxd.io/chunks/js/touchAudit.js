export const id = 78;
export const ids = [78];
export const modules = {
  7287: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startTouchAudit: () => Fp
    });
    var Zp = gp(18),
      Tp = gp(1662);
    const zp = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    };

    function Op(pp, op) {
      return {
        x: Math.round(.3 * pp),
        y: Math.round(.2 * op),
        w: Math.round(.4 * pp),
        h: Math.round(.55 * op)
      }
    }

    function Dp(pp, op) {
      const gp = Math.max(pp.x - (op.x + op.w), op.x - (pp.x + pp.w), 0),
        Zp = Math.max(pp.y - (op.y + op.h), op.y - (pp.y + pp.h), 0);
      return Math.hypot(gp, Zp)
    }

    function ap(pp, op) {
      const gp = Math.min(pp.x + pp.w, op.x + op.w) - Math.max(pp.x, op.x),
        Zp = Math.min(pp.y + pp.h, op.y + op.h) - Math.max(pp.y, op.y);
      return gp > 0 && Zp > 0 ? gp * Zp : 0
    }

    function Bp(pp, op) {
      let gp = "ok";
      for (const Zp of op)
        if (Zp.id === pp) {
          if ("error" === Zp.severity) return "error";
          gp = "warn"
        } return gp
    }
    var Ip = gp(2777);
    const lp = ["button", "a[href]", "input:not([type=hidden])", "select", "textarea", "[role=button]", "[role=link]", "[role=tab]", "[role=checkbox]", "[role=switch]", "[role=menuitem]", "[data-pad-focusable]", ".TouchKeyHit", ".InvenItem", ".TouchInventoryKey", ".TopRightIcon", ".ChatIconWrapper", ".CustomIcon .UiItemIcon"].join(", "),
      bp = ".TouchKeyHit.CanvasZone",
      jp = ".JumpKey, .CrouchKey, .TouchActionKey",
      qp = "touchAuditLayer",
      Cp = `#${qp}, .HudPreviewInGameUi`;

    function ip(pp) {
      var op, gp;
      const Zp = [...pp.classList].slice(0, 2).map((pp => `.${pp}`)).join(""),
        Tp = (null !== (op = null !== (gp = pp.getAttribute("aria-label")) && void 0 !== gp ? gp : pp.textContent) && void 0 !== op ? op : "").trim().replace(/\s+/g, " ").slice(0, 24);
      return `${pp.tagName.toLowerCase()}${Zp}${Tp?` "${Tp}"`:""}`
    }

    function Up(pp) {
      const op = Math.round(pp.left),
        gp = Math.round(pp.top);
      return {
        x: op,
        y: gp,
        w: Math.round(pp.right) - op,
        h: Math.round(pp.bottom) - gp
      }
    }

    function rp(pp, op, gp) {
      if (!(0, Ip.e)(pp)) return null;
      const Zp = pp.getBoundingClientRect(),
        Tp = Zp.right <= 0 || Zp.bottom <= 0 || Zp.left >= op || Zp.top >= gp;
      return Zp.width < 1 || Zp.height < 1 || Tp ? null : function(pp, op) {
        const gp = {
          left: op.left,
          top: op.top,
          right: op.right,
          bottom: op.bottom
        };
        for (let Zp = pp.parentElement; Zp && Zp !== document.body; Zp = Zp.parentElement) {
          const pp = getComputedStyle(Zp);
          if ("visible" === pp.overflowX && "visible" === pp.overflowY) continue;
          const Tp = Zp.getBoundingClientRect();
          if ("auto" !== pp.overflowX && "scroll" !== pp.overflowX && "auto" !== pp.overflowY && "scroll" !== pp.overflowY) {
            if (gp.left = Math.max(gp.left, Tp.left), gp.top = Math.max(gp.top, Tp.top), gp.right = Math.min(gp.right, Tp.right), gp.bottom = Math.min(gp.bottom, Tp.bottom), gp.right - gp.left < 1 || gp.bottom - gp.top < 1) return null
          } else if (op.left < Tp.left - 1 || op.top < Tp.top - 1 || op.right > Tp.right + 1 || op.bottom > Tp.bottom + 1) return null
        }
        return gp
      }(pp, Zp)
    }

    function dp(pp, op, gp) {
      return document.elementFromPoint(Math.min(op - 1, Math.max(0, pp.x + pp.w / 2)), Math.min(gp - 1, Math.max(0, pp.y + pp.h / 2)))
    }

    function Vp(pp, op, gp, Zp) {
      for (let Tp = pp; Tp && !Tp.contains(op); Tp = Tp.parentElement) {
        if ("none" === getComputedStyle(Tp).pointerEvents) continue;
        const pp = Tp.getBoundingClientRect();
        if (pp.width * pp.height > gp * Zp * .5) return !0
      }
      return !1
    }

    function vp(pp) {
      const op = document.createRange(),
        gp = [];
      for (const Tp of pp.childNodes) {
        var Zp;
        if (Tp.nodeType === Node.TEXT_NODE && null !== (Zp = Tp.textContent) && void 0 !== Zp && Zp.trim()) {
          op.selectNodeContents(Tp);
          for (const pp of op.getClientRects()) pp.width >= 1 && pp.height >= 1 && gp.push(Up(pp))
        }
      }
      return gp
    }
    var Sp = gp(1735);
    const Rp = {
      error: "#ff3b30",
      warn: "#ffcc00",
      ok: "#34c759"
    };

    function Fp() {
      const pp = document.createElement("div");
      pp.id = qp, pp.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:2147483647;font:bold 10px sans-serif";
      const op = document.createElement("div"),
        gp = document.createElement("pre");
      gp.id = "touchAuditReport", gp.style.cssText = "position:fixed;left:-10000px;top:0", pp.append(op, gp), document.body.append(pp);
      let Ip = "";
      (0, Sp.j)("touch", (() => gp.textContent));
      const Fp = () => {
        const pp = !(0, Tp.B)(),
          qp = function(pp) {
            const op = window.innerWidth,
              gp = window.innerHeight,
              Zp = new Set(document.querySelectorAll(lp)),
              Tp = [],
              zp = [];
            for (const lp of document.body.querySelectorAll("*")) {
              if (lp.closest(Cp)) continue;
              if ([...lp.childNodes].some((pp => {
                  var op;
                  return pp.nodeType === Node.TEXT_NODE && (null === (op = pp.textContent) || void 0 === op ? void 0 : op.trim())
                })) && !lp.closest("input, textarea, select") && zp.push(lp), lp.matches(bp)) {
                Tp.push(lp);
                continue
              }
              const pp = getComputedStyle(lp);
              if ("none" === pp.pointerEvents) continue;
              const op = "pointer" === pp.cursor && (null === lp.parentElement || "pointer" !== getComputedStyle(lp.parentElement).cursor);
              (Zp.has(lp) || op) && Tp.push(lp)
            }
            const Op = [],
              Dp = [],
              ap = new Map,
              Bp = new Map;
            for (const lp of Tp) {
              const Zp = rp(lp, op, gp);
              if (!Zp) continue;
              const zp = Up(Zp),
                Ip = dp(zp, op, gp);
              let qp = null;
              const Cp = lp.matches(bp) && Ip instanceof HTMLCanvasElement;
              if (Ip && !lp.contains(Ip) && !Cp) {
                const Zp = Tp.find((pp => pp !== lp && pp.contains(Ip) && !pp.contains(lp)));
                if (pp && !Zp || Vp(Ip, lp, op, gp)) {
                  Dp.push(`${ip(lp)} under ${ip(Ip)}`);
                  continue
                }
                qp = ip(null !== Zp && void 0 !== Zp ? Zp : Ip)
              }
              let vp = Bp.get(lp.parentElement);
              void 0 === vp && (vp = Bp.size, Bp.set(lp.parentElement, vp)), ap.set(lp, Op.length), Op.push({
                id: Op.length,
                label: ip(lp),
                ...zp,
                frequent: lp.matches(jp),
                parent: vp,
                ancestors: [],
                coveredBy: qp
              })
            }
            for (const [lp, bp] of ap)
              for (let pp = lp.parentElement; pp; pp = pp.parentElement) {
                const op = ap.get(pp);
                void 0 !== op && Op[bp].ancestors.push(op)
              }
            const Ip = [];
            for (const lp of zp) {
              if (!rp(lp, op, gp)) continue;
              const pp = vp(lp);
              if (0 === pp.length) continue;
              const Zp = dp(pp[0], op, gp);
              if (Zp && !lp.contains(Zp) && !(Zp instanceof HTMLCanvasElement) && Vp(Zp, lp, op, gp)) continue;
              const Tp = [];
              for (let op = lp; op; op = op.parentElement) {
                const pp = ap.get(op);
                void 0 !== pp && Tp.push(pp)
              }
              const zp = "currentCSSZoom" in lp ? lp.currentCSSZoom : 1,
                Op = Math.round(parseFloat(getComputedStyle(lp).fontSize) * zp * 10) / 10;
              Ip.push({
                label: ip(lp),
                size: Op,
                lines: pp,
                within: Tp
              })
            }
            return {
              vw: op,
              vh: gp,
              targets: Op,
              texts: Ip,
              underOverlay: Dp
            }
          }(pp),
          {
            vw: Fp,
            vh: Ap,
            targets: yp
          } = qp,
          sp = "inGame" === Zp.b.get("gameState") && !pp && Fp > Ap,
          Jp = function(pp, op) {
            let {
              vw: gp,
              vh: Zp,
              targets: Tp,
              texts: Bp
            } = pp;
            const Ip = [],
              lp = (pp, op, gp, Zp) => {
                Ip.push({
                  rule: pp,
                  severity: op,
                  label: gp.label,
                  id: gp.id,
                  detail: Zp
                })
              },
              bp = Op(gp, Zp);
            for (const Op of Tp) {
              const pp = Math.min(Op.w, Op.h);
              if ((Op.x < -1 || Op.y < -1 || Op.x + Op.w > gp + 1 || Op.y + Op.h > Zp + 1) && lp("off-screen", "error", Op, `${Op.w}\xd7${Op.h} at ${Op.x},${Op.y} runs off the ${gp}\xd7${Zp} screen`), null !== Op.coveredBy && lp("covered", "error", Op, `a tap on its centre lands on ${Op.coveredBy}`), pp < zp.minTarget ? lp("too-small", Op.ancestors.length > 0 ? "warn" : "error", Op, `${Op.w}\xd7${Op.h}, under ${zp.minTarget} px`) : Op.frequent && pp < zp.minFrequent && lp("small-frequent", "warn", Op, `pressed constantly but ${Op.w}\xd7${Op.h}, under ${zp.minFrequent} px`), op && Op.frequent) {
                const pp = Op.x + Op.w / 2,
                  op = Op.y + Op.h / 2,
                  Tp = Math.min(Math.hypot(pp, Zp - op), Math.hypot(gp - pp, Zp - op));
                Tp > zp.reachPx && lp("out-of-reach", "warn", Op, `centre ${Math.round(Tp)} px from the nearer thumb, beyond ${zp.reachPx} px`)
              }
              op && ap(Op, bp) > 0 && lp("in-play-area", "warn", Op, "in the middle of the screen, where players look and tap to play")
            }
            for (let Op = 0; Op < Tp.length; Op++)
              for (let pp = Op + 1; pp < Tp.length; pp++) {
                const op = Tp[Op],
                  gp = Tp[pp];
                if (op.ancestors.includes(gp.id) || gp.ancestors.includes(op.id)) continue;
                const Zp = Math.round(Dp(op, gp)),
                  Bp = op.parent === gp.parent && (0 === Zp || op.w === gp.w && op.h === gp.h);
                ap(op, gp) > 1 ? (lp("overlap", "error", op, `overlaps ${gp.label}: a tap there is ambiguous`), lp("overlap", "error", gp, `overlaps ${op.label}: a tap there is ambiguous`)) : !Bp && Zp < zp.minGap && (lp("crowded", "warn", op, `${Zp} px from ${gp.label}, under ${zp.minGap} px`), lp("crowded", "warn", gp, `${Zp} px from ${op.label}, under ${zp.minGap} px`))
              }
            for (const Op of Bp) {
              Op.size < zp.minText && Ip.push({
                rule: "small-text",
                severity: "warn",
                label: Op.label,
                id: null,
                detail: `${Op.size} px text, under ${zp.minText} px`
              });
              for (const pp of Tp) {
                const op = Op.lines.some((op => ap(op, pp) > 1));
                !Op.within.includes(pp.id) && op && lp("text-over-target", "warn", pp, `${Op.label} lies over it: a tap there may miss, and the text hides the control`)
              }
            }
            return Ip
          }(qp, sp);
        let Lp = `<svg width="${Fp}" height="${Ap}" style="position:absolute;inset:0">`;
        if (sp) {
          for (const op of [0, Fp]) Lp += `<circle cx="${op}" cy="${Ap}" r="${zp.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
          const pp = Op(Fp, Ap);
          Lp += `<rect x="${pp.x}" y="${pp.y}" width="${pp.w}" height="${pp.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
        }
        op.innerHTML = `${Lp}</svg>`;
        for (const gp of yp) {
          const pp = Rp[Bp(gp.id, Jp)],
            Zp = document.createElement("div");
          Zp.style.cssText = `position:absolute;left:${gp.x}px;top:${gp.y}px;width:${gp.w}px;height:${gp.h}px;box-sizing:border-box;border:2px solid ${pp}`;
          const Tp = document.createElement("span");
          Tp.textContent = `${gp.w}\xd7${gp.h}`, Tp.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${pp};color:#000`, Zp.append(Tp), op.append(Zp)
        }
        const kp = Jp.filter((pp => "error" === pp.severity)),
          Mp = Jp.filter((pp => "warn" === pp.severity)),
          np = yp.map((pp => Math.min(pp.w, pp.h))),
          Xp = `touch audit ${Fp}\xd7${Ap}${sp?", game HUD":""}: ${yp.length} targets${np.length>0?`, smallest ${Math.min(...np)} px`:""}, ${kp.length} errors, ${Mp.length} warnings`;
        gp.textContent = [Xp, ...[...kp, ...Mp].map((pp => `${pp.severity} ${pp.rule}: ${pp.label}: ${pp.detail}`)), ...qp.underOverlay.map((pp => `left out: ${pp}`)), "targets:", ...yp.map((pp => `${pp.label} ${pp.w}\xd7${pp.h} at ${pp.x},${pp.y}${pp.frequent?" (frequent)":""}`))].join("\n"), Xp !== Ip && (Ip = Xp, (0, Sp.l)("touch", Xp))
      };
      Fp(), setInterval(Fp, 2e3)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);