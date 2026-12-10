export const id = 62;
export const ids = [62];
export const modules = {
  54238: (rr, Wr, or) => {
    or.d(Wr, {
      startPlayerCountDebug: () => dr
    });
    var mr = or(42243),
      xr = or(2763);
    let Vr = 0,
      Zr = !1;

    function dr() {
      Zr || (Zr = !0, (0, mr.d)((rr => {
        "reset" !== rr.kind || rr.resume || (Vr = 0), Rr()
      })), Rr())
    }

    function Rr() {
      const rr = mr.h.ids().length;
      0 !== rr && rr !== Vr && (Vr = rr, (0, xr.k)("playercount", `players ${rr}`))
    }
  },
  42243: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr,
      h: () => Rr,
      i: () => Xr
    });
    var mr = or(2330),
      xr = or(1435),
      Vr = or(41947),
      Zr = or(41956),
      dr = or(41967);
    const Rr = new class {
      constructor() {
        this.members = new Map
      }
      apply(rr) {
        const Wr = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const mr of rr.sV) {
          let rr = this.members.get(mr.yV);
          if (rr || (rr = {
              name: null,
              settings: {}
            }, this.members.set(mr.yV, rr), Wr.added.push(mr.yV)), null !== mr.iV && (rr.name = mr.iV), null !== mr.PV || mr.jV.length > 0) {
            const or = null === mr.PV ? {} : JSON.parse(mr.PV);
            Object.assign(rr.settings, or);
            for (const Wr of mr.jV) delete rr.settings[Wr], or[Wr] = void 0;
            Wr.settingChanges.push({
              playerId: mr.yV,
              settings: or
            })
          }
        }
        for (const mr of rr.rZ) {
          const rr = this.members.get(mr);
          var or;
          if (rr) this.members.delete(mr), Wr.removed.push({
            playerId: mr,
            name: null !== (or = rr.name) && void 0 !== or ? or : void 0
          })
        }
        return Wr
      }
      has(rr) {
        return this.members.has(rr)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(rr) {
        var Wr, or;
        return null !== (Wr = null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : void 0
      }
      getSettings(rr) {
        var Wr;
        return null === (Wr = this.members.get(rr)) || void 0 === Wr ? void 0 : Wr.settings
      }
      getSetting(rr, Wr) {
        var or;
        return null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.settings[Wr]
      }
      clear() {
        this.members.clear()
      }
    };
    let gr = {};

    function Xr(rr) {
      return gr[rr]
    }
    const nr = new xr.e;

    function Sr(rr) {
      return nr.add(rr)
    }

    function Er(rr) {
      nr.callEach(rr, "a roster listener")
    }(0, dr.m)(Vr.gb, (rr => {
      const Wr = (0, Zr.d)(Vr.gb, rr);
      if (void 0 === Wr) return;
      const or = Wr.sV.some((rr => {
          let {
            yV: Wr,
            iV: or
          } = rr;
          return null !== or && Rr.has(Wr) && Rr.getName(Wr) !== or
        })),
        {
          added: xr,
          removed: dr,
          settingChanges: gr
        } = Rr.apply(Wr),
        Xr = new Set;
      for (const mr of gr)
        for (const rr in mr.settings) Xr.add(rr);
      const nr = or || xr.length > 0 || dr.length > 0;
      (nr || Xr.has("hideNameSeed")) && function() {
        const rr = new Map;
        for (const Wr of Rr.ids()) {
          const or = Rr.getName(Wr),
            mr = Rr.getSetting(Wr, "hideNameSeed");
          void 0 !== or && void 0 !== mr && null !== mr && rr.set(or, mr)
        }
        mr.c.replaceAll(rr)
      }(), Er({
        kind: "roster",
        members: nr,
        settings: Xr
      })
    })), (0, dr.m)(Vr.S, (rr => {
      const Wr = (0, Zr.d)(Vr.S, rr);
      if (void 0 !== Wr) {
        for (const {
            wV: rr,
            OV: or,
            kV: mr
          }
          of Wr) gr[rr] = {
          ...gr[rr],
          [or]: mr
        };
        Er({
          kind: "cosmetics",
          updates: Wr
        })
      }
    })), (0, dr.f)((() => {
      Rr.clear(), gr = {}, mr.c.clear(), Er({
        kind: "reset",
        resume: !1
      })
    })), (0, dr.i)((() => {
      Rr.clear(), Er({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);