export const id = 279;
export const ids = [279];
export const modules = {
  39626: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      rasterNametag: () => Es
    });
    var us = Gs(39631),
      ns = Gs(39638),
      cs = Gs(39735);
    async function Es(ss) {
      var ws;
      await cs.n.load();
      const Gs = {
          name: ss.name,
          info: null,
          colour: null !== (ws = ss.nameColour) && void 0 !== ws ? ws : "default",
          ranks: ss.ranks,
          effects: [],
          health: null,
          YE: null,
          hideNameSeed: null,
          player: !ss.isYou && void 0 === ss.relation
        },
        Es = document.createElement("canvas");
      Es.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ks, bs] = (0, ns.c)((0, ns.e)(us.c.Nametag, Gs), Es, !0);
      return 0 === Ks || 0 === bs ? null : {
        src: Es.toDataURL("image/png"),
        width: Ks,
        height: bs
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);