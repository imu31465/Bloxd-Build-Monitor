export const id = 273;
export const ids = [273];
export const modules = {
  39446: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      rasterNametag: () => Re
    });
    var le = je(39455),
      Me = je(39457),
      ae = je(39552);
    async function Re(ee) {
      var Qe;
      await ae.h.load();
      const je = {
          name: ee.name,
          info: null,
          colour: null !== (Qe = ee.nameColour) && void 0 !== Qe ? Qe : "default",
          ranks: ee.ranks,
          effects: [],
          health: null,
          gR: null,
          hideNameSeed: null,
          player: !ee.isYou && void 0 === ee.relation
        },
        Re = document.createElement("canvas");
      Re.getContext("2d", {
        willReadFrequently: !0
      });
      const [ne, Ye] = (0, Me.e)((0, Me.f)(le.c.Nametag, je), Re, !0);
      return 0 === ne || 0 === Ye ? null : {
        src: Re.toDataURL("image/png"),
        width: ne,
        height: Ye
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);