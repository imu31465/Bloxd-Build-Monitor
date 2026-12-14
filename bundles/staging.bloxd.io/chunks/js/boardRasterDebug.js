export const id = 9;
export const ids = [9];
export const modules = {
  7306: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap,
      g: () => bp,
      h: () => Op,
      l: () => jp,
      p: () => qp
    });
    var Zp = gp(1817),
      Tp = gp(7312);
    const zp = "skyblock_hub";

    function Op() {
      var pp;
      const op = (0, Zp.b)();
      return op.gameNameWithVariation !== zp || null === op.websocketUrl ? null : `${op.websocketUrl} ${null!==(pp=op.lobbyName)&&void 0!==pp?pp:""}`
    }
    const Dp = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      ap = "other",
      Bp = new Map;
    let Ip = null,
      lp = new Map;

    function bp() {
      Bp.clear(), Ip = null
    }

    function jp(pp, op, gp, Zp) {
      var zp, bp;
      const jp = Op();
      if (null === jp) return;
      jp !== Ip && (Bp.clear(), Ip = jp);
      const qp = (0, Tp.k)(pp, {}),
        Cp = "string" === typeof qp.opts ? qp.opts : null,
        ip = "string" === typeof qp.top ? qp.top : null,
        Up = JSON.stringify(null !== (zp = qp.around) && void 0 !== zp ? zp : null),
        rp = function(pp) {
          var op;
          const gp = null === (op = (0, Tp.k)(pp, null)) || void 0 === op ? void 0 : op.leaderboard;
          return "string" === typeof gp ? gp : ""
        }(Cp),
        dp = null !== (bp = Dp.get(rp)) && void 0 !== bp ? bp : ap;
      let Vp = lp.get(dp);
      void 0 === Vp && (Vp = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, lp.set(dp, Vp)), Vp.rasters++, Vp.pixels += op * gp, Vp.ms += Zp;
      const vp = Bp.get(rp);
      void 0 === vp ? Vp.first++ : vp.text === pp ? Vp.same++ : vp.top !== ip ? Vp.top++ : vp.around !== Up ? Vp.around++ : Vp.opts++, Bp.set(rp, {
        text: pp,
        top: ip,
        around: Up
      })
    }

    function qp() {
      const pp = lp;
      return lp = new Map, pp
    }
  },
  7301: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      startBoardRasterDebug: () => Cp
    });
    var Zp = gp(7306);
    const Tp = 6e4,
      zp = 5,
      Op = [...Zp.b.values(), Zp.c];
    var Dp = gp(1735);
    const ap = 1e3,
      Bp = [];
    let Ip = 0,
      lp = 0,
      bp = 0,
      jp = 0,
      qp = !1;

    function Cp() {
      (0, Dp.p)() && (0, Dp.u)((() => {
        Up(), rp()
      })), jp = Date.now(), document.addEventListener("visibilitychange", (() => {
        qp ||= document.hidden
      })), setInterval(ip, ap)
    }

    function ip() {
      const pp = Date.now(),
        op = Math.max(0, pp - jp);
      jp = pp;
      const gp = qp || document.hidden;
      if (qp = document.hidden, null === (0, Zp.h)()) return Up(), void(0, Zp.g)();
      lp += op, gp && (bp += op), lp >= Tp && Up()
    }

    function Up() {
      const pp = (0, Zp.p)();
      if (0 === pp.size && (0 === lp || bp >= lp)) return lp = 0, void(bp = 0);
      const op = function(pp) {
        let {
          minute: op,
          hubMs: gp,
          hiddenMs: Zp,
          counts: Tp
        } = pp;
        const zp = [`boards v1 min=${op} hubS=${Math.round(gp/1e3)} hidS=${Math.round(Zp/1e3)}`];
        for (const Dp of Op) {
          const pp = Tp.get(Dp);
          if (void 0 === pp || 0 === pp.rasters) continue;
          const op = (pp.pixels / 1e6).toFixed(1);
          zp.push(`${Dp}=${pp.rasters}/${pp.first}/${pp.same}/${pp.top}/${pp.around}/${pp.opts}/${op}/${Math.round(pp.ms)}`)
        }
        return 1 === zp.length && zp.push("none"), zp.join(" ")
      }({
        minute: Ip,
        hubMs: lp,
        hiddenMs: bp,
        counts: pp
      });
      Ip++, lp = 0, bp = 0, (0, Dp.p)() ? (Bp.push(op), Bp.length >= zp && rp()) : (0, Dp.l)("boards", op)
    }

    function rp() {
      for (const pp of Bp.splice(0))(0, Dp.l)("boards", pp)
    }
  },
  7312: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp,
      e: () => qp,
      i: () => bp,
      k: () => Ip,
      m: () => lp
    });
    var Zp = gp(3944),
      Tp = gp(441);
    const zp = 1024,
      Op = 1536,
      Dp = 2 * Zp.j + 1,
      ap = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Bp = 1.5;

    function Ip(pp, op, gp) {
      if ("string" !== typeof pp) return op;
      try {
        const gp = JSON.parse(pp);
        return gp && "object" === typeof gp ? gp : op
      } catch (Zp) {
        return void 0 !== gp && console.error(`Couldn't parse ${gp}`, Zp), op
      }
    }

    function lp(pp) {
      return Ip(pp, null, "a leaderboard's rows")
    }

    function bp(pp, op) {
      var gp, Zp;
      return null !== op && void 0 !== op ? op : {
        status: null !== (gp = pp.status) && void 0 !== gp ? gp : "loading",
        entries: null !== (Zp = pp.entries) && void 0 !== Zp ? Zp : []
      }
    }

    function jp(pp, op) {
      return "number" === typeof pp && Number.isFinite(pp) && pp > 0 ? pp : op
    }

    function qp(pp, op) {
      const gp = jp(pp.size, 1);
      let Zp = jp(pp.width, jp(2.5 * gp, 2.5)),
        Tp = jp(pp.height, jp(3.75 * gp, 3.75));
      Number.isFinite(zp * Tp / Zp) && Number.isFinite(Op * Zp / Tp) || (Zp = 2.5, Tp = 3.75);
      const Dp = Tp / Zp,
        ap = Math.max(1, Math.min(zp, op / Dp));
      return {
        width: Zp,
        height: Tp,
        layoutWidth: Math.max(zp, Op / Dp),
        layoutHeight: Math.max(Op, zp * Dp),
        pixelWidth: Math.round(ap),
        pixelHeight: Math.round(Math.max(1, Math.min(op, ap * Dp)))
      }
    }

    function Cp(pp, op, gp, Op, Ip, lp) {
      pp.setTransform(1, 0, 0, 1, 0, 0), pp.fillStyle = Tp.E.defaultNameTagBackground, pp.fillRect(0, 0, op, gp), pp.scale(op / Op.layoutWidth, gp / Op.layoutHeight), pp.translate((Op.layoutWidth - zp) / 2, 0),
        function(pp, op, gp, zp) {
          var Op, Ip, lp, bp;
          const {
            top: jp,
            around: qp,
            showPlayerText: Cp,
            localPlayerDbId: rp
          } = gp, {
            whiteUiText: dp,
            grayUiText: Vp,
            yellowUiText: vp
          } = Tp.E;
          pp.textBaseline = "middle";
          const Sp = function(op, gp, Zp, Tp, zp, Op) {
              let Dp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              pp.font = `bold ${Tp}px 'Jetbrains Mono', monospace`, pp.fillStyle = zp, pp.textAlign = Dp;
              let ap = op.replace(/[\r\n\t]/g, " ");
              if (pp.measureText(ap).width > Op) {
                for (; ap.length > 0 && pp.measureText(`${ap}\u2026`).width > Op;) ap = ap.slice(0, -1);
                ap += "\u2026"
              }
              pp.fillText(ap, gp, Zp)
            },
            Rp = op => {
              pp.fillStyle = dp, pp.globalAlpha = .15, pp.fillRect(24, op, 976, 2), pp.globalAlpha = 1
            },
            Fp = null === rp ? null : (0, Tp.sc)(rp),
            Ap = pp => null !== Fp && pp.playerHash === Fp,
            yp = ip(jp.entries, Zp.m),
            sp = "ready" === jp.status && yp.length > 0,
            Jp = null === qp ? [] : ip(qp.entries, Dp),
            Lp = yp.some(Ap),
            kp = null === qp ? null : function(pp) {
              const op = pp;
              if (!op || !Number.isFinite(op.rank) || !Number.isFinite(op.tied) || !Number.isFinite(op.total)) return null;
              return op
            }(qp.standing),
            Mp = Jp.find(Ap),
            np = yp.find(Ap),
            Xp = null === kp || void 0 === Mp ? null : {
              value: Mp.value,
              rank: kp.rank
            },
            mp = Up(yp, void 0 === np || np.value === (null === Xp || void 0 === Xp ? void 0 : Xp.value) ? Xp : null),
            Wp = Up(Jp, Xp),
            cp = (pp, op) => {
              const gp = pp.findIndex(Ap);
              return gp >= 0 ? op[gp] : null
            },
            Gp = null !== (Op = null !== (Ip = null === kp || void 0 === kp ? void 0 : kp.rank) && void 0 !== Ip ? Ip : cp(Jp, Wp)) && void 0 !== Op ? Op : cp(yp, mp);
          pp.font = "bold 34px 'Jetbrains Mono', monospace";
          const wp = [...sp ? mp : [], ...Lp ? [] : Wp],
            Pp = Math.min(280, Math.max(0, ...wp.map((op => pp.measureText(ap.format(op)).width)))),
            Hp = Pp <= 80,
            Yp = Hp ? 80 : 32 + Pp,
            xp = Hp ? 148 : Yp + 28,
            Qp = 660 - xp;
          Sp(`TOP ${Zp.m}  /  ALL TIME`, 24, 52, 28, Vp, 976), Sp(Cp ? String(null !== (lp = op.title) && void 0 !== lp ? lp : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, dp, 976), Sp("RANK", 32, 174, 28, Vp, xp - 40), Sp("PLAYER", xp, 174, 28, Vp, Qp), Sp(Cp ? String(null !== (bp = op.scoreLabel) && void 0 !== bp ? bp : "Score").slice(0, 24) : "Score", 992, 174, 28, Vp, 304, "right"), Rp(202);
          const Ep = (zp - 232) / (Zp.m + Bp + Dp),
            hp = 208 + Zp.m * Ep,
            tp = hp + Bp * Ep,
            ep = (op, gp, Zp, Tp) => {
              const zp = Ap(op);
              pp.fillStyle = zp ? vp : dp, pp.globalAlpha = zp ? .15 : Tp ? .035 : 0, pp.fillRect(24, Zp - Ep / 2 + 1, 976, Ep - 2), pp.globalAlpha = 1;
              const Op = zp ? vp : dp;
              Sp(ap.format(gp), Yp, Zp, 34, Op, Hp ? 80 : Pp, Hp ? "center" : "right"), Sp(Cp ? String(op.name).slice(0, 64) : "Player", xp, Zp, 34, Op, Qp);
              const Dp = ap.format(op.value);
              Sp(pp.measureText(Dp).width > 304 ? op.value.toExponential(6) : Dp, 992, Zp, 34, Op, 304, "right")
            };
          if (sp)
            for (const [Zp, Tp] of yp.entries()) ep(Tp, mp[Zp], 208 + (Zp + .5) * Ep, Zp % 2 === 0);
          else {
            const pp = "error" === jp.status,
              op = pp ? "Couldn't load leaderboard" : "ready" === jp.status ? "No scores yet" : "Loading leaderboard\u2026",
              gp = pp ? "Trying again shortly" : "ready" === jp.status ? "Be the first on the board!" : "Fetching the top players",
              Zp = (208 + hp) / 2;
            Sp(op, 512, Zp - 28, 40, pp ? Tp.E.redUiText : dp, 960, "center"), Sp(gp, 512, Zp + 27, 30, Vp, 960, "center")
          }
          const fp = hp + Bp * Ep / 2;
          if (null === Gp) Rp(fp);
          else {
            const op = null === kp ? 0 : kp.tied - 1,
              gp = `YOUR RANK #${ap.format(Gp)}${null===kp?"":` of ${ap.format(kp.total)}`}`;
            pp.font = "bold 36px 'Jetbrains Mono', monospace";
            const Zp = Math.max(20, Math.min(36, Math.floor(34560 / pp.measureText(gp).width)));
            Sp(gp, 512, fp - (op > 0 ? 15 : 0), Zp, vp, 960, "center"), op > 0 && Sp(`Tied with ${ap.format(op)} other${1===op?"":"s"}`, 512, fp + 24, 24, Vp, 960, "center")
          }
          if (null === qp) return;
          const Kp = tp + Dp * Ep / 2;
          if (Lp) Sp(`You're in the top ${Zp.m}!`, 512, Kp, 40, vp, 960, "center");
          else if (0 === Jp.length) Sp("You're not on this board yet", 512, Kp, 34, Vp, 960, "center");
          else
            for (const [Zp, Tp] of Jp.entries()) ep(Tp, Wp[Zp], tp + (Zp + .5) * Ep, Zp % 2 === 0)
        }(pp, Ip, lp, Op.layoutHeight)
    }

    function ip(pp, op) {
      return Array.isArray(pp) ? pp.slice(0, op).filter((pp => pp && Number.isFinite(pp.rank) && Number.isFinite(pp.value))) : []
    }

    function Up(pp, op) {
      const gp = [];
      let Zp = !1;
      return pp.forEach(((Tp, zp) => {
        if (null !== op && Tp.value === op.value) return void gp.push(op.rank);
        const Op = zp > 0 && Tp.value === pp[zp - 1].value;
        Op || (Zp = 0 === zp && 1 !== Tp.rank), gp.push(Op && !Zp ? gp[zp - 1] : Tp.rank)
      })), gp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);