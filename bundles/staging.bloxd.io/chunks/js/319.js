export const id = 319;
export const ids = [319];
export const modules = {
  41220: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      rasterNametag: () => IO
    });
    var TO = MO(41223),
      SO = MO(41225),
      HO = MO(41316);
    async function IO(OO) {
      var DO;
      await HO.l.load();
      const MO = {
          name: OO.name,
          info: null,
          colour: null !== (DO = OO.nameColour) && void 0 !== DO ? DO : "default",
          ranks: OO.ranks,
          effects: [],
          health: null,
          KQ: null,
          hideNameSeed: null,
          player: !OO.isYou && void 0 === OO.relation
        },
        IO = document.createElement("canvas");
      IO.getContext("2d", {
        willReadFrequently: !0
      });
      const [uO, kO] = (0, SO.c)((0, SO.g)(TO.c.Nametag, MO), IO, !0);
      return 0 === uO || 0 === kO ? null : {
        src: IO.toDataURL("image/png"),
        width: uO,
        height: kO
      }
    }
  },
  41232: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(OO, DO).getContext("2d", MO);
      const TO = document.createElement("canvas");
      return TO.width = OO, TO.height = DO, TO.getContext("2d", MO)
    }

    function SO(OO, DO) {
      return OO.getContext("2d", DO)
    }
    MO.d(DO, {
      b: () => SO,
      c: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);