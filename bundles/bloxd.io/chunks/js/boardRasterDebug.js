export const id = 9;
export const ids = [9];
export const modules = {
  6713: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      f: () => fb,
      i: () => wb,
      k: () => Sb,
      l: () => Xb,
      o: () => Gb
    });
    var Yb = Qb(1676),
      Vb = Qb(6720);
    const Hb = "skyblock_hub";

    function Sb() {
      var bb;
      const Lb = (0, Yb.e)();
      return Lb.gameNameWithVariation !== Hb || null === Lb.websocketUrl ? null : `${Lb.websocketUrl} ${null!==(bb=Lb.lobbyName)&&void 0!==bb?bb:""}`
    }
    const rb = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      fb = "other",
      mb = new Map;
    let Ab = null,
      Fb = new Map;

    function wb() {
      mb.clear(), Ab = null
    }

    function Xb(bb, Lb, Qb, Yb) {
      var Hb, wb;
      const Xb = Sb();
      if (null === Xb) return;
      Xb !== Ab && (mb.clear(), Ab = Xb);
      const Gb = (0, Vb.j)(bb, {}),
        Tb = "string" === typeof Gb.opts ? Gb.opts : null,
        kb = "string" === typeof Gb.top ? Gb.top : null,
        ib = JSON.stringify(null !== (Hb = Gb.around) && void 0 !== Hb ? Hb : null),
        ab = function(bb) {
          var Lb;
          const Qb = null === (Lb = (0, Vb.j)(bb, null)) || void 0 === Lb ? void 0 : Lb.leaderboard;
          return "string" === typeof Qb ? Qb : ""
        }(Tb),
        lb = null !== (wb = rb.get(ab)) && void 0 !== wb ? wb : fb;
      let Nb = Fb.get(lb);
      void 0 === Nb && (Nb = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Fb.set(lb, Nb)), Nb.rasters++, Nb.pixels += Lb * Qb, Nb.ms += Yb;
      const sb = mb.get(ab);
      void 0 === sb ? Nb.first++ : sb.text === bb ? Nb.same++ : sb.top !== kb ? Nb.top++ : sb.around !== ib ? Nb.around++ : Nb.opts++, mb.set(ab, {
        text: bb,
        top: kb,
        around: ib
      })
    }

    function Gb() {
      const bb = Fb;
      return Fb = new Map, bb
    }
  },
  6704: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      startBoardRasterDebug: () => Tb
    });
    var Yb = Qb(6713);
    const Vb = 6e4,
      Hb = 5,
      Sb = [...Yb.c.values(), Yb.f];
    var rb = Qb(4419);
    const fb = 1e3,
      mb = [];
    let Ab = 0,
      Fb = 0,
      wb = 0,
      Xb = 0,
      Gb = !1;

    function Tb() {
      (0, rb.r)() && (0, rb.z)((() => {
        ib(), ab()
      })), Xb = Date.now(), document.addEventListener("visibilitychange", (() => {
        Gb ||= document.hidden
      })), setInterval(kb, fb)
    }

    function kb() {
      const bb = Date.now(),
        Lb = Math.max(0, bb - Xb);
      Xb = bb;
      const Qb = Gb || document.hidden;
      if (Gb = document.hidden, null === (0, Yb.k)()) return ib(), void(0, Yb.i)();
      Fb += Lb, Qb && (wb += Lb), Fb >= Vb && ib()
    }

    function ib() {
      const bb = (0, Yb.o)();
      if (0 === bb.size && (0 === Fb || wb >= Fb)) return Fb = 0, void(wb = 0);
      const Lb = function(bb) {
        let {
          minute: Lb,
          hubMs: Qb,
          hiddenMs: Yb,
          counts: Vb
        } = bb;
        const Hb = [`boards v1 min=${Lb} hubS=${Math.round(Qb/1e3)} hidS=${Math.round(Yb/1e3)}`];
        for (const rb of Sb) {
          const bb = Vb.get(rb);
          if (void 0 === bb || 0 === bb.rasters) continue;
          const Lb = (bb.pixels / 1e6).toFixed(1);
          Hb.push(`${rb}=${bb.rasters}/${bb.first}/${bb.same}/${bb.top}/${bb.around}/${bb.opts}/${Lb}/${Math.round(bb.ms)}`)
        }
        return 1 === Hb.length && Hb.push("none"), Hb.join(" ")
      }({
        minute: Ab,
        hubMs: Fb,
        hiddenMs: wb,
        counts: bb
      });
      Ab++, Fb = 0, wb = 0, (0, rb.r)() ? (mb.push(Lb), mb.length >= Hb && ab()) : (0, rb.j)("boards", Lb)
    }

    function ab() {
      for (const bb of mb.splice(0))(0, rb.j)("boards", bb)
    }
  },
  6720: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      e: () => Gb,
      i: () => wb,
      j: () => Ab,
      l: () => Fb
    });
    var Yb = Qb(3524),
      Vb = Qb(445);
    const Hb = 1024,
      Sb = 1536,
      rb = 2 * Yb.j + 1,
      fb = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      mb = 1.5;

    function Ab(bb, Lb, Qb) {
      if ("string" !== typeof bb) return Lb;
      try {
        const Qb = JSON.parse(bb);
        return Qb && "object" === typeof Qb ? Qb : Lb
      } catch (Yb) {
        return void 0 !== Qb && console.error(`Couldn't parse ${Qb}`, Yb), Lb
      }
    }

    function Fb(bb) {
      return Ab(bb, null, "a leaderboard's rows")
    }

    function wb(bb, Lb) {
      var Qb, Yb;
      return null !== Lb && void 0 !== Lb ? Lb : {
        status: null !== (Qb = bb.status) && void 0 !== Qb ? Qb : "loading",
        entries: null !== (Yb = bb.entries) && void 0 !== Yb ? Yb : []
      }
    }

    function Xb(bb, Lb) {
      return "number" === typeof bb && Number.isFinite(bb) && bb > 0 ? bb : Lb
    }

    function Gb(bb, Lb) {
      const Qb = Xb(bb.size, 1);
      let Yb = Xb(bb.width, Xb(2.5 * Qb, 2.5)),
        Vb = Xb(bb.height, Xb(3.75 * Qb, 3.75));
      Number.isFinite(Hb * Vb / Yb) && Number.isFinite(Sb * Yb / Vb) || (Yb = 2.5, Vb = 3.75);
      const rb = Vb / Yb,
        fb = Math.max(1, Math.min(Hb, Lb / rb));
      return {
        width: Yb,
        height: Vb,
        layoutWidth: Math.max(Hb, Sb / rb),
        layoutHeight: Math.max(Sb, Hb * rb),
        pixelWidth: Math.round(fb),
        pixelHeight: Math.round(Math.max(1, Math.min(Lb, fb * rb)))
      }
    }

    function Tb(bb, Lb, Qb, Sb, Ab, Fb) {
      bb.setTransform(1, 0, 0, 1, 0, 0), bb.fillStyle = Vb.G.defaultNameTagBackground, bb.fillRect(0, 0, Lb, Qb), bb.scale(Lb / Sb.layoutWidth, Qb / Sb.layoutHeight), bb.translate((Sb.layoutWidth - Hb) / 2, 0),
        function(bb, Lb, Qb, Hb) {
          var Sb, Ab, Fb, wb;
          const {
            top: Xb,
            around: Gb,
            showPlayerText: Tb,
            localPlayerDbId: ab
          } = Qb, {
            whiteUiText: lb,
            grayUiText: Nb,
            yellowUiText: sb
          } = Vb.G;
          bb.textBaseline = "middle";
          const xb = function(Lb, Qb, Yb, Vb, Hb, Sb) {
              let rb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              bb.font = `bold ${Vb}px 'Jetbrains Mono', monospace`, bb.fillStyle = Hb, bb.textAlign = rb;
              let fb = Lb.replace(/[\r\n\t]/g, " ");
              if (bb.measureText(fb).width > Sb) {
                for (; fb.length > 0 && bb.measureText(`${fb}\u2026`).width > Sb;) fb = fb.slice(0, -1);
                fb += "\u2026"
              }
              bb.fillText(fb, Qb, Yb)
            },
            zb = Lb => {
              bb.fillStyle = lb, bb.globalAlpha = .15, bb.fillRect(24, Lb, 976, 2), bb.globalAlpha = 1
            },
            Pb = null === ab ? null : (0, Vb.xc)(ab),
            gb = bb => null !== Pb && bb.playerHash === Pb,
            Jb = kb(Xb.entries, Yb.k),
            eb = "ready" === Xb.status && Jb.length > 0,
            Kb = null === Gb ? [] : kb(Gb.entries, rb),
            pb = Jb.some(gb),
            Mb = null === Gb ? null : function(bb) {
              const Lb = bb;
              if (!Lb || !Number.isFinite(Lb.rank) || !Number.isFinite(Lb.tied) || !Number.isFinite(Lb.total)) return null;
              return Lb
            }(Gb.standing),
            ob = Kb.find(gb),
            jb = Jb.find(gb),
            Ib = null === Mb || void 0 === ob ? null : {
              value: ob.value,
              rank: Mb.rank
            },
            Eb = ib(Jb, void 0 === jb || jb.value === (null === Ib || void 0 === Ib ? void 0 : Ib.value) ? Ib : null),
            Ob = ib(Kb, Ib),
            Bb = (bb, Lb) => {
              const Qb = bb.findIndex(gb);
              return Qb >= 0 ? Lb[Qb] : null
            },
            hb = null !== (Sb = null !== (Ab = null === Mb || void 0 === Mb ? void 0 : Mb.rank) && void 0 !== Ab ? Ab : Bb(Kb, Ob)) && void 0 !== Sb ? Sb : Bb(Jb, Eb);
          bb.font = "bold 34px 'Jetbrains Mono', monospace";
          const tb = [...eb ? Eb : [], ...pb ? [] : Ob],
            Cb = Math.min(280, Math.max(0, ...tb.map((Lb => bb.measureText(fb.format(Lb)).width)))),
            qb = Cb <= 80,
            ub = qb ? 80 : 32 + Cb,
            cb = qb ? 148 : ub + 28,
            yb = 660 - cb;
          xb(`TOP ${Yb.k}  /  ALL TIME`, 24, 52, 28, Nb, 976), xb(Tb ? String(null !== (Fb = Lb.title) && void 0 !== Fb ? Fb : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, lb, 976), xb("RANK", 32, 174, 28, Nb, cb - 40), xb("PLAYER", cb, 174, 28, Nb, yb), xb(Tb ? String(null !== (wb = Lb.scoreLabel) && void 0 !== wb ? wb : "Score").slice(0, 24) : "Score", 992, 174, 28, Nb, 304, "right"), zb(202);
          const Wb = (Hb - 232) / (Yb.k + mb + rb),
            Db = 208 + Yb.k * Wb,
            Ub = Db + mb * Wb,
            Zb = (Lb, Qb, Yb, Vb) => {
              const Hb = gb(Lb);
              bb.fillStyle = Hb ? sb : lb, bb.globalAlpha = Hb ? .15 : Vb ? .035 : 0, bb.fillRect(24, Yb - Wb / 2 + 1, 976, Wb - 2), bb.globalAlpha = 1;
              const Sb = Hb ? sb : lb;
              xb(fb.format(Qb), ub, Yb, 34, Sb, qb ? 80 : Cb, qb ? "center" : "right"), xb(Tb ? String(Lb.name).slice(0, 64) : "Player", cb, Yb, 34, Sb, yb);
              const rb = fb.format(Lb.value);
              xb(bb.measureText(rb).width > 304 ? Lb.value.toExponential(6) : rb, 992, Yb, 34, Sb, 304, "right")
            };
          if (eb)
            for (const [Yb, Vb] of Jb.entries()) Zb(Vb, Eb[Yb], 208 + (Yb + .5) * Wb, Yb % 2 === 0);
          else {
            const bb = "error" === Xb.status,
              Lb = bb ? "Couldn't load leaderboard" : "ready" === Xb.status ? "No scores yet" : "Loading leaderboard\u2026",
              Qb = bb ? "Trying again shortly" : "ready" === Xb.status ? "Be the first on the board!" : "Fetching the top players",
              Yb = (208 + Db) / 2;
            xb(Lb, 512, Yb - 28, 40, bb ? Vb.G.redUiText : lb, 960, "center"), xb(Qb, 512, Yb + 27, 30, Nb, 960, "center")
          }
          const nb = Db + mb * Wb / 2;
          if (null === hb) zb(nb);
          else {
            const Lb = null === Mb ? 0 : Mb.tied - 1,
              Qb = `YOUR RANK #${fb.format(hb)}${null===Mb?"":` of ${fb.format(Mb.total)}`}`;
            bb.font = "bold 36px 'Jetbrains Mono', monospace";
            const Yb = Math.max(20, Math.min(36, Math.floor(34560 / bb.measureText(Qb).width)));
            xb(Qb, 512, nb - (Lb > 0 ? 15 : 0), Yb, sb, 960, "center"), Lb > 0 && xb(`Tied with ${fb.format(Lb)} other${1===Lb?"":"s"}`, 512, nb + 24, 24, Nb, 960, "center")
          }
          if (null === Gb) return;
          const vb = Ub + rb * Wb / 2;
          if (pb) xb(`You're in the top ${Yb.k}!`, 512, vb, 40, sb, 960, "center");
          else if (0 === Kb.length) xb("You're not on this board yet", 512, vb, 34, Nb, 960, "center");
          else
            for (const [Yb, Vb] of Kb.entries()) Zb(Vb, Ob[Yb], Ub + (Yb + .5) * Wb, Yb % 2 === 0)
        }(bb, Ab, Fb, Sb.layoutHeight)
    }

    function kb(bb, Lb) {
      return Array.isArray(bb) ? bb.slice(0, Lb).filter((bb => bb && Number.isFinite(bb.rank) && Number.isFinite(bb.value))) : []
    }

    function ib(bb, Lb) {
      const Qb = [];
      let Yb = !1;
      return bb.forEach(((Vb, Hb) => {
        if (null !== Lb && Vb.value === Lb.value) return void Qb.push(Lb.rank);
        const Sb = Hb > 0 && Vb.value === bb[Hb - 1].value;
        Sb || (Yb = 0 === Hb && 1 !== Vb.rank), Qb.push(Sb && !Yb ? Qb[Hb - 1] : Vb.rank)
      })), Qb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);