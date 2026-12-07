export const id = 272;
export const ids = [272];
export const modules = {
  39186: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      rasterNametag: () => Sb
    });
    var Yb = Qb(39189),
      Vb = Qb(39195),
      Hb = Qb(39291);
    async function Sb(bb) {
      var Lb;
      await Hb.n.load();
      const Qb = {
          name: bb.name,
          info: null,
          colour: null !== (Lb = bb.nameColour) && void 0 !== Lb ? Lb : "default",
          ranks: bb.ranks,
          effects: [],
          health: null,
          CS: null,
          hideNameSeed: null,
          player: !bb.isYou && void 0 === bb.relation
        },
        Sb = document.createElement("canvas");
      Sb.getContext("2d", {
        willReadFrequently: !0
      });
      const [rb, fb] = (0, Vb.e)((0, Vb.h)(Yb.b.Nametag, Qb), Sb, !0);
      return 0 === rb || 0 === fb ? null : {
        src: Sb.toDataURL("image/png"),
        width: rb,
        height: fb
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);