export const id = 272;
export const ids = [272];
export const modules = {
  39283: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      rasterNametag: () => bx
    });
    var Zx = gx(39289),
      Px = gx(39293),
      Ux = gx(39391);
    async function bx(xx) {
      var px;
      await Ux.l.load();
      const gx = {
          name: xx.name,
          info: null,
          colour: null !== (px = xx.nameColour) && void 0 !== px ? px : "default",
          ranks: xx.ranks,
          effects: [],
          health: null,
          Gb: null,
          hideNameSeed: null,
          player: !xx.isYou && void 0 === xx.relation
        },
        bx = document.createElement("canvas");
      bx.getContext("2d", {
        willReadFrequently: !0
      });
      const [Fx, fx] = (0, Px.e)((0, Px.f)(Zx.d.Nametag, gx), bx, !0);
      return 0 === Fx || 0 === fx ? null : {
        src: bx.toDataURL("image/png"),
        width: Fx,
        height: fx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);