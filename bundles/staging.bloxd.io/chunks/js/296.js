export const id = 296;
export const ids = [296];
export const modules = {
  40865: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      rasterNametag: () => qY
    });
    var lY = bY(40873),
      HY = bY(40878),
      vY = bY(40951);
    async function qY(YY) {
      var QY;
      await vY.j.load();
      const bY = {
          name: YY.name,
          info: null,
          colour: null !== (QY = YY.nameColour) && void 0 !== QY ? QY : "default",
          ranks: YY.ranks,
          effects: [],
          health: null,
          GV: null,
          hideNameSeed: null,
          player: !YY.isYou && void 0 === YY.relation
        },
        qY = document.createElement("canvas");
      qY.getContext("2d", {
        willReadFrequently: !0
      });
      const [BY, VY] = (0, HY.b)((0, HY.c)(lY.d.Nametag, bY), qY, !0);
      return 0 === BY || 0 === VY ? null : {
        src: qY.toDataURL("image/png"),
        width: BY,
        height: VY
      }
    }
  },
  40885: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(YY, QY).getContext("2d", bY);
      const lY = document.createElement("canvas");
      return lY.width = YY, lY.height = QY, lY.getContext("2d", bY)
    }

    function HY(YY, QY) {
      return YY.getContext("2d", QY)
    }
    bY.d(QY, {
      b: () => HY,
      e: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);