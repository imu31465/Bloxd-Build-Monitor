export const id = 332;
export const ids = [332];
export const modules = {
  43219: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      h: () => ap,
      k: () => Ip
    });
    var Zp = gp(2616),
      Tp = gp(1670),
      zp = gp(42912),
      Op = gp(42921),
      Dp = gp(42936);
    const ap = new class {
      constructor() {
        this.members = new Map
      }
      apply(pp) {
        const op = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Zp of pp.Vp) {
          let pp = this.members.get(Zp.vp);
          if (pp || (pp = {
              name: null,
              settings: {}
            }, this.members.set(Zp.vp, pp), op.added.push(Zp.vp)), null !== Zp.Sp && (pp.name = Zp.Sp), null !== Zp.Rp || Zp.Fp.length > 0) {
            const gp = null === Zp.Rp ? {} : JSON.parse(Zp.Rp);
            Object.assign(pp.settings, gp);
            for (const op of Zp.Fp) delete pp.settings[op], gp[op] = void 0;
            op.settingChanges.push({
              playerId: Zp.vp,
              settings: gp
            })
          }
        }
        for (const Zp of pp.Ap) {
          const pp = this.members.get(Zp);
          var gp;
          if (pp) this.members.delete(Zp), op.removed.push({
            playerId: Zp,
            name: null !== (gp = pp.name) && void 0 !== gp ? gp : void 0
          })
        }
        return op
      }
      has(pp) {
        return this.members.has(pp)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(pp) {
        var op, gp;
        return null !== (op = null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : void 0
      }
      getSettings(pp) {
        var op;
        return null === (op = this.members.get(pp)) || void 0 === op ? void 0 : op.settings
      }
      getSetting(pp, op) {
        var gp;
        return null === (gp = this.members.get(pp)) || void 0 === gp ? void 0 : gp.settings[op]
      }
      clear() {
        this.members.clear()
      }
    };
    let Bp = {};

    function Ip(pp) {
      return Bp[pp]
    }
    const lp = new Tp.b;

    function bp(pp) {
      return lp.add(pp)
    }

    function jp(pp) {
      lp.callEach(pp, "a roster listener")
    }(0, Dp.l)(zp.V, (pp => {
      const op = (0, Op.f)(zp.V, pp);
      if (void 0 === op) return;
      const gp = op.Vp.some((pp => {
          let {
            vp: op,
            Sp: gp
          } = pp;
          return null !== gp && ap.has(op) && ap.getName(op) !== gp
        })),
        {
          added: Tp,
          removed: Dp,
          settingChanges: Bp
        } = ap.apply(op),
        Ip = new Set;
      for (const Zp of Bp)
        for (const pp in Zp.settings) Ip.add(pp);
      const lp = gp || Tp.length > 0 || Dp.length > 0;
      (lp || Ip.has("hideNameSeed")) && function() {
        const pp = new Map;
        for (const op of ap.ids()) {
          const gp = ap.getName(op),
            Zp = ap.getSetting(op, "hideNameSeed");
          void 0 !== gp && void 0 !== Zp && null !== Zp && pp.set(gp, Zp)
        }
        Zp.b.replaceAll(pp)
      }(), jp({
        kind: "roster",
        members: lp,
        settings: Ip
      })
    })), (0, Dp.l)(zp.L, (pp => {
      const op = (0, Op.f)(zp.L, pp);
      if (void 0 !== op) {
        for (const {
            lZ: pp,
            bZ: gp,
            jZ: Zp
          }
          of op) Bp[pp] = {
          ...Bp[pp],
          [gp]: Zp
        };
        jp({
          kind: "cosmetics",
          updates: op
        })
      }
    })), (0, Dp.f)((() => {
      ap.clear(), Bp = {}, Zp.b.clear(), jp({
        kind: "reset",
        resume: !1
      })
    })), (0, Dp.h)((() => {
      ap.clear(), jp({
        kind: "reset",
        resume: !0
      })
    }))
  },
  55590: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      packetTapSource: () => bp
    });
    var Zp = gp(2637),
      Tp = gp(42882),
      zp = gp(7407),
      Op = gp(43219),
      Dp = gp(40925),
      ap = gp(18),
      Bp = (gp(1817), gp(41474), gp(7417));

    function Ip(pp) {
      const op = pp.host(),
        gp = [],
        Zp = [NaN, NaN, NaN];
      let zp = Number.MAX_SAFE_INTEGER,
        Op = !1;
      if (null !== op && void 0 !== op && op.isCoreRunning)
        if (op.api.readPosition(op.api.localId, Zp)) {
          Op = op.chunks.isLoaded(Zp[0], Zp[1], Zp[2]);
          const pp = op.api.apiView;
          zp = Math.max(Math.abs(Tp.u.localVel(pp, 0, 0)), Math.abs(Tp.u.localVel(pp, 0, 1)), Math.abs(Tp.u.localVel(pp, 0, 2))), Op || gp.push("the player's chunk isn't stored")
        } else gp.push("the local player hasn't spawned");
      else gp.push("no game session");
      const Dp = pp.header();
      let Ip = !0;
      if (pp.rendererBound()) {
        var lp, bp;
        const pp = null !== (lp = null === Dp || void 0 === Dp ? void 0 : Dp.firstView) && void 0 !== lp ? lp : Bp.eb.NotYet,
          op = null !== (bp = null === Dp || void 0 === Dp ? void 0 : Dp.renderPending) && void 0 !== bp ? bp : 0;
        pp === Bp.eb.NotYet && (Ip = !1, gp.push("the first view hasn't drawn")), 0 !== op && (Ip = !1, gp.push(`${op} renderer jobs pending`))
      }
      const jp = Op ? 0 : 1;
      return {
        gameState: ap.b.get("gameState"),
        playerChunkReady: Op,
        pendingChunks: jp,
        pendingByQueue: {
          playerChunk: jp
        },
        sceneReady: Ip,
        notReady: gp,
        playerPosition: Zp,
        playerSpeed: zp
      }
    }
    const lp = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function bp(pp) {
      const op = () => {
          const pp = (0, Dp.h)();
          return null !== pp && void 0 !== pp && pp.isCoreRunning ? pp : null
        },
        gp = [0, 0, 0];
      return {
        loadState: () => {
          const gp = Ip({
              host: Dp.h,
              ...pp
            }),
            Zp = op(),
            [zp, Op, ap] = gp.playerPosition;
          let Bp = 0;
          if (Zp && Number.isFinite(zp) && Number.isFinite(Op) && Number.isFinite(ap))
            for (const [pp, op, Dp] of lp) Zp.chunks.isLoaded(zp + pp * Tp.D, Op + op * Tp.D, ap + Dp * Tp.D) || Bp++;
          else Bp = 1;
          return {
            ...gp,
            pendingChunks: Bp,
            pendingByQueue: {
              ...gp.pendingByQueue,
              toRequest: Bp,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var op, gp;
          return null !== (op = null === (gp = pp.header()) || void 0 === gp ? void 0 : gp.tickIndex) && void 0 !== op ? op : null
        },
        pose: () => {
          const pp = op();
          if (null === pp || void 0 === pp || !pp.api.readPosition(pp.api.localId, gp)) return null;
          const Zp = pp.api.apiView;
          return {
            p: [gp[0], gp[1], gp[2]],
            h: Tp.u.heading(Zp, 0),
            pi: Tp.u.pitch(Zp, 0)
          }
        },
        eye: () => {
          const pp = op();
          if (!pp) return null;
          const gp = pp.api.apiView;
          return [Tp.u.Vop(gp, 0, 0), Tp.u.Vop(gp, 0, 1), Tp.u.Vop(gp, 0, 2)]
        },
        look: pp => {
          const gp = op();
          return !!gp && (gp.clientApi.turnCamera([pp[0], pp[1], pp[2]], 0), !0)
        },
        move: pp => {
          var gp;
          const Zp = op();
          return null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp.padMove(pp.x, pp.y, pp.speed, pp.headingOffset, pp.padBits, 0)) && void 0 !== gp && gp
        },
        blockAt: (pp, gp, Zp) => {
          const Tp = op();
          return Tp ? Tp.chunks.SO(pp, gp, Zp) : null
        },
        roomPlayers: () => Op.h.ids().length,
        otherPlayerNames: () => {
          var pp;
          const gp = null === (pp = op()) || void 0 === pp ? void 0 : pp.api.localId;
          return Op.h.ids().filter((pp => +pp !== gp)).map((pp => Op.h.getName(pp))).filter((pp => !!pp))
        },
        clientOption: pp => Zp.d.values[pp],
        onTicks: pp => (0, zp.D)((op => {
          op > 0 && pp()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);