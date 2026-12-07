export const id = 61;
export const ids = [61];
export const modules = {
  58201: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      startPlayerCountDebug: () => rb
    });
    var Yb = Qb(44985),
      Vb = Qb(4419);
    let Hb = 0,
      Sb = !1;

    function rb() {
      Sb || (Sb = !0, (0, Yb.d)((bb => {
        "reset" !== bb.kind || bb.resume || (Hb = 0), fb()
      })), fb())
    }

    function fb() {
      const bb = Yb.e.ids().length;
      0 !== bb && bb !== Hb && (Hb = bb, (0, Vb.j)("playercount", `players ${bb}`))
    }
  },
  44985: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Xb,
      e: () => mb,
      i: () => Fb
    });
    var Yb = Qb(42688),
      Vb = Qb(2421),
      Hb = Qb(1583),
      Sb = Qb(44797),
      rb = Qb(44801),
      fb = Qb(44813);
    const mb = new Yb.d;
    let Ab = {};

    function Fb(bb) {
      return Ab[bb]
    }
    const wb = new Hb.e;

    function Xb(bb) {
      return wb.add(bb)
    }

    function Gb(bb) {
      wb.callEach(bb, "a roster listener")
    }(0, fb.l)(Sb.$, (bb => {
      const Lb = (0, rb.g)(Sb.$, bb);
      if (void 0 === Lb) return;
      const Qb = Lb.zH.some((bb => {
          let {
            PH: Lb,
            gH: Qb
          } = bb;
          return null !== Qb && mb.has(Lb) && mb.getName(Lb) !== Qb
        })),
        {
          added: Yb,
          removed: Hb,
          settingChanges: fb
        } = mb.apply(Lb),
        Ab = new Set;
      for (const Vb of fb)
        for (const bb in Vb.settings) Ab.add(bb);
      const Fb = Qb || Yb.length > 0 || Hb.length > 0;
      (Fb || Ab.has("hideNameSeed")) && function() {
        const bb = new Map;
        for (const Lb of mb.ids()) {
          const Qb = mb.getName(Lb),
            Yb = mb.getSetting(Lb, "hideNameSeed");
          void 0 !== Qb && void 0 !== Yb && null !== Yb && bb.set(Qb, Yb)
        }
        Vb.c.replaceAll(bb)
      }(), Gb({
        kind: "roster",
        members: Fb,
        settings: Ab
      })
    })), (0, fb.l)(Sb.O, (bb => {
      const Lb = (0, rb.g)(Sb.O, bb);
      if (void 0 !== Lb) {
        for (const {
            CV: bb,
            qV: Qb,
            uV: Yb
          }
          of Lb) Ab[bb] = {
          ...Ab[bb],
          [Qb]: Yb
        };
        Gb({
          kind: "cosmetics",
          updates: Lb
        })
      }
    })), (0, fb.f)((() => {
      mb.clear(), Ab = {}, Vb.c.clear(), Gb({
        kind: "reset",
        resume: !1
      })
    })), (0, fb.h)((() => {
      mb.clear(), Gb({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42688: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        this.members = new Map
      }
      apply(bb) {
        const Lb = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Yb of bb.zH) {
          let bb = this.members.get(Yb.PH);
          if (bb || (bb = {
              name: null,
              settings: {}
            }, this.members.set(Yb.PH, bb), Lb.added.push(Yb.PH)), null !== Yb.gH && (bb.name = Yb.gH), null !== Yb.JH || Yb.eH.length > 0) {
            const Qb = null === Yb.JH ? {} : JSON.parse(Yb.JH);
            Object.assign(bb.settings, Qb);
            for (const Lb of Yb.eH) delete bb.settings[Lb], Qb[Lb] = void 0;
            Lb.settingChanges.push({
              playerId: Yb.PH,
              settings: Qb
            })
          }
        }
        for (const Yb of bb.KH) {
          const bb = this.members.get(Yb);
          var Qb;
          if (bb) this.members.delete(Yb), Lb.removed.push({
            playerId: Yb,
            name: null !== (Qb = bb.name) && void 0 !== Qb ? Qb : void 0
          })
        }
        return Lb
      }
      has(bb) {
        return this.members.has(bb)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : void 0
      }
      getSettings(bb) {
        var Lb;
        return null === (Lb = this.members.get(bb)) || void 0 === Lb ? void 0 : Lb.settings
      }
      getSetting(bb, Lb) {
        var Qb;
        return null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.settings[Lb]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);