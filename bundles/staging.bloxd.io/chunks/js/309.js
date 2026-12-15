export const id = 309;
export const ids = [309];
export const modules = {
  41224: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      rasterNametag: () => xD
    });
    var kD = FD(41229),
      sD = FD(41231),
      UD = FD(41337);
    async function xD(DD) {
      var JD;
      await UD.k.load();
      const FD = {
          name: DD.name,
          info: null,
          colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
          ranks: DD.ranks,
          effects: [],
          health: null,
          Dp: null,
          hideNameSeed: null,
          player: !DD.isYou && void 0 === DD.relation
        },
        xD = document.createElement("canvas");
      xD.getContext("2d", {
        willReadFrequently: !0
      });
      const [dD, uD] = (0, sD.c)((0, sD.f)(kD.b.Nametag, FD), xD, !0);
      return 0 === dD || 0 === uD ? null : {
        src: xD.toDataURL("image/png"),
        width: dD,
        height: uD
      }
    }
  },
  41240: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
      const kD = document.createElement("canvas");
      return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
    }

    function sD(DD, JD) {
      return DD.getContext("2d", JD)
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);