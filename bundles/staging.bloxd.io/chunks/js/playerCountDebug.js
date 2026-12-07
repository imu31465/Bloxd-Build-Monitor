export const id = 61;
export const ids = [61];
export const modules = {
  58019: (xx, px, gx) => {
    gx.d(px, {
      startPlayerCountDebug: () => Fx
    });
    var Zx = gx(44940),
      Px = gx(4468);
    let Ux = 0,
      bx = !1;

    function Fx() {
      bx || (bx = !0, (0, Zx.d)((xx => {
        "reset" !== xx.kind || xx.resume || (Ux = 0), fx()
      })), fx())
    }

    function fx() {
      const xx = Zx.h.ids().length;
      0 !== xx && xx !== Ux && (Ux = xx, (0, Px.i)("playercount", `players ${xx}`))
    }
  },
  44940: (xx, px, gx) => {
    gx.d(px, {
      d: () => wx,
      h: () => zx,
      i: () => sx
    });
    var Zx = gx(42741),
      Px = gx(2411),
      Ux = gx(1544),
      bx = gx(44691),
      Fx = gx(44695),
      fx = gx(44714);
    const zx = new Zx.e;
    let kx = {};

    function sx(xx) {
      return kx[xx]
    }
    const ax = new Ux.d;

    function wx(xx) {
      return ax.add(xx)
    }

    function Nx(xx) {
      ax.callEach(xx, "a roster listener")
    }(0, fx.o)(bx.$, (xx => {
      const px = (0, Fx.e)(bx.$, xx);
      if (void 0 === px) return;
      const gx = px.XU.some((xx => {
          let {
            yU: px,
            DU: gx
          } = xx;
          return null !== gx && zx.has(px) && zx.getName(px) !== gx
        })),
        {
          added: Zx,
          removed: Ux,
          settingChanges: fx
        } = zx.apply(px),
        kx = new Set;
      for (const Px of fx)
        for (const xx in Px.settings) kx.add(xx);
      const sx = gx || Zx.length > 0 || Ux.length > 0;
      (sx || kx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const px of zx.ids()) {
          const gx = zx.getName(px),
            Zx = zx.getSetting(px, "hideNameSeed");
          void 0 !== gx && void 0 !== Zx && null !== Zx && xx.set(gx, Zx)
        }
        Px.b.replaceAll(xx)
      }(), Nx({
        kind: "roster",
        members: sx,
        settings: kx
      })
    })), (0, fx.o)(bx.O, (xx => {
      const px = (0, Fx.e)(bx.O, xx);
      if (void 0 !== px) {
        for (const {
            jP: xx,
            RP: gx,
            AP: Zx
          }
          of px) kx[xx] = {
          ...kx[xx],
          [gx]: Zx
        };
        Nx({
          kind: "cosmetics",
          updates: px
        })
      }
    })), (0, fx.h)((() => {
      zx.clear(), kx = {}, Px.b.clear(), Nx({
        kind: "reset",
        resume: !1
      })
    })), (0, fx.k)((() => {
      zx.clear(), Nx({
        kind: "reset",
        resume: !0
      })
    }))
  },
  42741: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const px = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Zx of xx.XU) {
          let xx = this.members.get(Zx.yU);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(Zx.yU, xx), px.added.push(Zx.yU)), null !== Zx.DU && (xx.name = Zx.DU), null !== Zx.JU || Zx.QU.length > 0) {
            const gx = null === Zx.JU ? {} : JSON.parse(Zx.JU);
            Object.assign(xx.settings, gx);
            for (const px of Zx.QU) delete xx.settings[px], gx[px] = void 0;
            px.settingChanges.push({
              playerId: Zx.yU,
              settings: gx
            })
          }
        }
        for (const Zx of xx.KU) {
          const xx = this.members.get(Zx);
          var gx;
          if (xx) this.members.delete(Zx), px.removed.push({
            playerId: Zx,
            name: null !== (gx = xx.name) && void 0 !== gx ? gx : void 0
          })
        }
        return px
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var px, gx;
        return null !== (px = null === (gx = this.members.get(xx)) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : void 0
      }
      getSettings(xx) {
        var px;
        return null === (px = this.members.get(xx)) || void 0 === px ? void 0 : px.settings
      }
      getSetting(xx, px) {
        var gx;
        return null === (gx = this.members.get(xx)) || void 0 === gx ? void 0 : gx.settings[px]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);