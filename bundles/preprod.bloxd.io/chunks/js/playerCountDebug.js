export const id = 62;
export const ids = [62];
export const modules = {
  55579: (pp, op, gp) => {
    gp.d(op, {
      startPlayerCountDebug: () => Dp
    });
    var Zp = gp(43219),
      Tp = gp(1735);
    let zp = 0,
      Op = !1;

    function Dp() {
      Op || (Op = !0, (0, Zp.d)((pp => {
        "reset" !== pp.kind || pp.resume || (zp = 0), ap()
      })), ap())
    }

    function ap() {
      const pp = Zp.h.ids().length;
      0 !== pp && pp !== zp && (zp = pp, (0, Tp.l)("playercount", `players ${pp}`))
    }
  },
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
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);