export const id = 62;
export const ids = [62];
export const modules = {
  54408: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      startPlayerCountDebug: () => ox
    });
    var Kx = Hx(42407),
      rx = Hx(2888);
    let vx = 0,
      Bx = !1;

    function ox() {
      Bx || (Bx = !0, (0, Kx.d)((xx => {
        "reset" !== xx.kind || xx.resume || (vx = 0), fx()
      })), fx())
    }

    function fx() {
      const xx = Kx.f.ids().length;
      0 !== xx && xx !== vx && (vx = xx, (0, rx.m)("playercount", `players ${xx}`))
    }
  },
  42407: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      f: () => fx,
      g: () => Tx
    });
    var Kx = Hx(2440),
      rx = Hx(1518),
      vx = Hx(42100),
      Bx = Hx(42103),
      ox = Hx(42115);
    const fx = new class {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const Ex = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Kx of xx.HH) {
          let xx = this.members.get(Kx.KH);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(Kx.KH, xx), Ex.added.push(Kx.KH)), null !== Kx.rH && (xx.name = Kx.rH), null !== Kx.vH || Kx.BH.length > 0) {
            const Hx = null === Kx.vH ? {} : JSON.parse(Kx.vH);
            Object.assign(xx.settings, Hx);
            for (const Ex of Kx.BH) delete xx.settings[Ex], Hx[Ex] = void 0;
            Ex.settingChanges.push({
              playerId: Kx.KH,
              settings: Hx
            })
          }
        }
        for (const Kx of xx.oH) {
          const xx = this.members.get(Kx);
          var Hx;
          if (xx) this.members.delete(Kx), Ex.removed.push({
            playerId: Kx,
            name: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : void 0
          })
        }
        return Ex
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var Ex, Hx;
        return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
      }
      getSettings(xx) {
        var Ex;
        return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
      }
      getSetting(xx, Ex) {
        var Hx;
        return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
      }
      clear() {
        this.members.clear()
      }
    };
    let cx = {};

    function Tx(xx) {
      return cx[xx]
    }
    const px = new rx.e;

    function hx(xx) {
      return px.add(xx)
    }

    function Px(xx) {
      px.callEach(xx, "a roster listener")
    }(0, ox.g)(vx._, (xx => {
      const Ex = (0, Bx.f)(vx._, xx);
      if (void 0 === Ex) return;
      const Hx = Ex.HH.some((xx => {
          let {
            KH: Ex,
            rH: Hx
          } = xx;
          return null !== Hx && fx.has(Ex) && fx.getName(Ex) !== Hx
        })),
        {
          added: rx,
          removed: ox,
          settingChanges: cx
        } = fx.apply(Ex),
        Tx = new Set;
      for (const Kx of cx)
        for (const xx in Kx.settings) Tx.add(xx);
      const px = Hx || rx.length > 0 || ox.length > 0;
      (px || Tx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const Ex of fx.ids()) {
          const Hx = fx.getName(Ex),
            Kx = fx.getSetting(Ex, "hideNameSeed");
          void 0 !== Hx && void 0 !== Kx && null !== Kx && xx.set(Hx, Kx)
        }
        Kx.c.replaceAll(xx)
      }(), Px({
        kind: "roster",
        members: px,
        settings: Tx
      })
    })), (0, ox.g)(vx.N, (xx => {
      const Ex = (0, Bx.f)(vx.N, xx);
      if (void 0 !== Ex) {
        for (const {
            QH: xx,
            nH: Hx,
            wH: Kx
          }
          of Ex) cx[xx] = {
          ...cx[xx],
          [Hx]: Kx
        };
        Px({
          kind: "cosmetics",
          updates: Ex
        })
      }
    })), (0, ox.d)((() => {
      fx.clear(), cx = {}, Kx.c.clear(), Px({
        kind: "reset",
        resume: !1
      })
    })), (0, ox.f)((() => {
      fx.clear(), Px({
        kind: "reset",
        resume: !0
      })
    }))
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);