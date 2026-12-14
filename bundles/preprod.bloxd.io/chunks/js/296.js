export const id = 296;
export const ids = [296];
export const modules = {
  40627: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      rasterNametag: () => Op
    });
    var Zp = gp(40636),
      Tp = gp(40642),
      zp = gp(40728);
    async function Op(pp) {
      var op;
      await zp.j.load();
      const gp = {
          name: pp.name,
          info: null,
          colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
          ranks: pp.ranks,
          effects: [],
          health: null,
          Wa: null,
          hideNameSeed: null,
          player: !pp.isYou && void 0 === pp.relation
        },
        Op = document.createElement("canvas");
      Op.getContext("2d", {
        willReadFrequently: !0
      });
      const [Dp, ap] = (0, Tp.b)((0, Tp.d)(Zp.c.Nametag, gp), Op, !0);
      return 0 === Dp || 0 === ap ? null : {
        src: Op.toDataURL("image/png"),
        width: Dp,
        height: ap
      }
    }
  },
  40646: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
      const Zp = document.createElement("canvas");
      return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
    }

    function Tp(pp, op) {
      return pp.getContext("2d", op)
    }
    gp.d(op, {
      b: () => Tp,
      d: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);