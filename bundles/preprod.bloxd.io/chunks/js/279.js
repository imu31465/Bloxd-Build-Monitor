export const id = 279;
export const ids = [279];
export const modules = {
  39787: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      rasterNametag: () => bt
    });
    var Lt = ht(39795),
      Rt = ht(39801),
      At = ht(39902);
    async function bt(tt) {
      var pt;
      await At.i.load();
      const ht = {
          name: tt.name,
          info: null,
          colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          ub: null,
          hideNameSeed: null,
          player: !tt.isYou && void 0 === tt.relation
        },
        bt = document.createElement("canvas");
      bt.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
      return 0 === Ut || 0 === Gt ? null : {
        src: bt.toDataURL("image/png"),
        width: Ut,
        height: Gt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);